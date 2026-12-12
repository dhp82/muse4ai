import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { REPO, SITE_URL } from "@content/site";
import { installerArgs } from "../src/shared/updates";
import { TOAST_ACTIVATOR_CLSID } from "../src/main/toast";

// Build 3.3 — the installer scripts' contract with the app (Spec AC-UNI-01…05, AC-UPD-06, AC-RBK-03). The scripts run
// only on Windows; their behaviour is exercised in the isolated Windows lab, these checks keep the shared values aligned.

const dir = path.resolve(__dirname, "../installer");
// A Windows checkout may turn LF into CRLF (core.autocrlf); compare script text with LF line ends.
const read = (f: string) => fs.readFileSync(path.join(dir, f), "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
const install = read("install.ps1");
const uninstall = read("uninstall.ps1");
const setup = read("setup.iss");
const fn = (src: string, name: string) => {
  const start = src.search(new RegExp(`function ${name}[ (]`));
  expect(start, `${name} exists`).toBeGreaterThan(-1);
  return src.slice(start, src.indexOf("\n}\n", start) + 2);
};

describe("Windows Settings › Apps entry (AC-UNI-01)", () => {
  it("both scripts name the entry with the same function", () => {
    expect(fn(install, "Get-UninstallKeyName")).toBe(fn(uninstall, "Get-UninstallKeyName"));
  });
  it("shows only an Uninstall button and the site's own links", () => {
    const reg = fn(install, "Register-Uninstall");
    for (const k of ["NoModify", "NoRepair"]) expect(reg).toContain(`'${k}'`);
    expect(reg).toContain(`URLInfoAbout         = '${SITE_URL}'`);
    expect(reg).toContain(`URLUpdateInfo        = '${SITE_URL}/download'`);
    expect(reg).toContain(`HelpLink             = '${REPO.issuesUrl}'`);
    expect(reg).toContain("Publisher            = 'Muse4AI'");
    expect(reg).toMatch(/UninstallString\s+= .*-Gui/);
  });
});

describe("tools kept for uninstall and rollback (AC-UNI-02)", () => {
  it("copies both verified scripts into <install folder>\\tools after a successful install", () => {
    expect(fn(install, "Save-Tools")).toContain("@('install.ps1', 'uninstall.ps1')");
    expect(install).toMatch(/Write-FirstLanguage\s*\n# The app is installed at this point[^\n]*\ntry \{ Save-Tools; Register-Uninstall \$version \}/);
  });
});

describe("uninstall touches only its own install (AC-UNI-03…05)", () => {
  it("removes data only for the standard folder or a lab, and keeps the library", () => {
    expect(uninstall).toContain("$canRemoveData = [bool]$LabData -or ($InstallRoot -ieq $defaultRoot)");
    // The only folders it deletes besides the install folder are the two app-data folders.
    expect(uninstall.match(/Remove-Item -Recurse -Force \$\w+/g)).toEqual(["Remove-Item -Recurse -Force $InstallRoot", "Remove-Item -Recurse -Force $d"]);
    expect(uninstall).toContain("foreach ($d in @($roamingDir, $localDir))");
  });
  it("stops helpers only when no Muse4AI runs anywhere, and checks shortcut / Run / activator targets", () => {
    expect(uninstall).toContain("if (-not $anyApp) {");
    expect((uninstall.match(/Test-Inside/g) ?? []).length).toBeGreaterThanOrEqual(4);
    expect(uninstall).toContain(TOAST_ACTIVATOR_CLSID);
  });
  it("asks a running app to quit the normal way and waits at most 45 seconds", () => {
    expect(uninstall).toContain("-ArgumentList '--quit'");
    expect(uninstall).toContain("AddSeconds(45)");
  });
});

describe("app ↔ installer arguments (AC-UPD-06, AC-RBK-03)", () => {
  it("setup reads the parameters the app passes and hands the folder to install.ps1", () => {
    const args = installerArgs("en", "C:\\X\\Muse4AI");
    for (const p of ["INSTALLROOT", "RELAUNCH"]) expect(args.some((a) => a.startsWith(`/${p}=`))).toBe(true);
    expect(setup).toContain("{param:INSTALLROOT|}");
    expect(setup).toContain("{param:RELAUNCH|0}");
    expect(setup).toContain("Args := Args + ' -InstallRoot \"' + Root + '\"';");
    expect(setup).toMatch(/Filename: "\{code:AppExe\}"; Flags: nowait; Check: ShouldRelaunch/);
  });
  it("install.ps1 accepts every switch the app's rollback uses", () => {
    const params = install.slice(install.indexOf("param("), install.indexOf(")\n", install.indexOf("param(")));
    for (const p of ["$Rollback", "$Target", "$CloseRunning", "$Gui", "$InstallRoot", "$Lang"]) expect(params).toContain(p);
  });
});

describe("the muse4ai command line on Windows (Build 4.0, AC-API-06)", () => {
  const pkg = fs.readFileSync(path.join(dir, "..", "scripts", "package-win.mjs"), "utf8");
  const saveCli = fn(install, "Save-Cli");
  // The launcher the installer writes, line by line, as cmd.exe will read it.
  const launcher = [...saveCli.matchAll(/^    '(.*)',?$/gm)].map((m) => m[1].replace(/''/g, "'"));

  it("the package carries the command line beside the app, with the line ends each file needs, and refuses a version that differs", () => {
    expect(pkg).toContain('[["muse4ai.mjs", "\\n"], ["muse4ai", "\\n"], ["muse4ai.cmd", "\\r\\n"]]');
    expect(pkg).toContain(".concat(cliStage)");
    expect(pkg).toContain('path.join(appDir, "resources", "cli", f)');
    expect(pkg).toContain("if (cliVersion !== version) throw new Error(");
    // The app's own code stays inside the asar; the command line is a plain file a terminal can start.
    expect(pkg).not.toMatch(/keep = \[[^\]]*cli/);
  });
  it("one launcher for every version: it reads current.txt, starts that version's copy with the app's runtime and passes the exit code on", () => {
    expect(launcher[0]).toBe("@echo off");
    expect(launcher).toContain('if exist "%M4_ROOT%\\current.txt" set /p M4_VER=<"%M4_ROOT%\\current.txt"');
    expect(launcher).toContain('set "M4_APP=%M4_ROOT%\\app-%M4_VER%"');
    const run = launcher.indexOf('"%M4_APP%\\Muse4AI.exe" "%M4_APP%\\resources\\cli\\muse4ai.mjs" %*');
    expect(run).toBeGreaterThan(0);
    expect(launcher[run - 1]).toBe("set ELECTRON_RUN_AS_NODE=1");
    expect(launcher[run + 1]).toBe("exit /b %ERRORLEVEL%");
    // A version without the command line (after a rollback) says so and exits 1 instead of starting the app's window.
    expect(launcher.indexOf('if not exist "%M4_APP%\\resources\\cli\\muse4ai.mjs" goto missing')).toBeLessThan(run);
    expect(launcher.slice(launcher.indexOf(":missing")).join("\n")).toMatch(/1>&2\nexit \/b 1$/);
    for (const line of launcher) expect(line).toMatch(/^[\x20-\x7e]*$/);
    expect(saveCli).toContain("[Text.Encoding]::ASCII");
    expect(saveCli).toContain('-join "`r`n"');
    // Same path as the packaged wrapper uses for the script.
    const wrapper = fs.readFileSync(path.join(dir, "..", "cli", "muse4ai.cmd"), "utf8");
    expect(wrapper).toContain('set "M4_APP=%~dp0..\\..\\Muse4AI.exe"');
  });
  it("only the standard install puts the command on PATH, without rewriting the other entries; uninstall takes off only its own entry", () => {
    const reg = fn(install, "Register-CliPath");
    expect(reg).toContain("if ($NoPath -or $labData -or ($InstallRoot -ine $defaultRoot)) { return $false }");
    const unreg = fn(uninstall, "Unregister-CliPath");
    for (const f of [reg, unreg]) {
      expect(f).toContain("$bin = Join-Path $InstallRoot 'bin'");
      // The stored (unexpanded) value and its kind are kept: %USERPROFILE%-style entries of the user stay as they are.
      expect(f).toContain("[Microsoft.Win32.RegistryValueOptions]::DoNotExpandEnvironmentNames");
      expect(f).toContain("$envKey.GetValueKind('Path')");
      expect(f).not.toMatch(/SetEnvironmentVariable\('Path'/i);
      expect(f).not.toContain("setx");
    }
    expect(reg).toMatch(/-ieq \$bin\) \{ return \$true \}/);
    expect(unreg).toContain("-ine $bin }");
    expect(unreg).toContain("if ($kept.Count -eq $entries.Count) { return }");
    expect(install).toMatch(/try \{ Save-Cli; \$cliReady = \$true; \$cliOnPath = Register-CliPath \} catch/);
    expect(uninstall).toMatch(/\ntry \{ Unregister-CliPath \} catch/);
    const params = install.slice(install.indexOf("param("), install.indexOf(")\n", install.indexOf("param(")));
    expect(params).toContain("[switch]$NoPath");
  });
  it("a running muse4ai command is not “the app is open”: both scripts tell it apart the same way and end it before files are replaced or removed", () => {
    expect(fn(install, "Test-CliRun")).toBe(fn(uninstall, "Test-CliRun"));
    expect(fn(install, "Stop-CliRuns")).toBe(fn(uninstall, "Stop-CliRuns"));
    const test = fn(install, "Test-CliRun");
    // What it looks for is the path the launcher puts on the command line; an unreadable command line is never one.
    expect(test).toContain("'\\\\resources\\\\cli\\\\muse4ai\\.mjs'");
    expect(new RegExp("\\\\resources\\\\cli\\\\muse4ai\\.mjs").test('"C:\\X\\app-1\\Muse4AI.exe" "C:\\X\\app-1\\resources\\cli\\muse4ai.mjs" status')).toBe(true);
    expect(test).toContain("[bool]$p.CommandLine -and");
    expect(fn(install, "Test-AppRunning")).toMatch(/if \(-not \$p\.ExecutablePath\) \{ return \$true \}\n\s+if \(Test-CliRun \$p\) \{ continue \}/);
    expect(fn(uninstall, "Get-RunningApps")).toContain("-and -not (Test-CliRun $_) })");
    // Only runs from this install folder are ended, and only once the package is verified / the removal starts.
    expect(fn(install, "Stop-CliRuns")).toContain("$_.ExecutablePath.StartsWith($InstallRoot + '\\', [StringComparison]::OrdinalIgnoreCase)");
    expect(install.indexOf("\nStop-CliRuns\n")).toBeGreaterThan(install.indexOf("Package verified"));
    expect(install.indexOf("\nStop-CliRuns\n")).toBeLessThan(install.indexOf("ExtractToDirectory"));
    expect(uninstall.indexOf("\nStop-CliRuns\n")).toBeLessThan(uninstall.indexOf("Remove-Item -Recurse -Force $InstallRoot"));
    expect(uninstall.indexOf("\nStop-CliRuns\n")).toBeGreaterThan(uninstall.indexOf("Set-Busy (T 'Removing Muse4AI…'"));
  });
});

describe("Windows PowerShell 5.1 reads the scripts correctly", () => {
  it("packaging writes both scripts as UTF-8 with BOM (BOM-less Vietnamese text breaks the parser there)", () => {
    const pkg = fs.readFileSync(path.join(dir, "..", "scripts", "package-win.mjs"), "utf8");
    const at = pkg.indexOf('for (const f of ["install.ps1"');
    const list = pkg.slice(at, pkg.indexOf("]) {", at));
    expect(at).toBeGreaterThan(0);
    for (const f of ["install.ps1", "uninstall.ps1"]) expect(list).toContain(`"${f}"`);
    expect(pkg).toContain('"\\uFEFF" + text');
  });
  it("uninstall points its child processes at the lab copy when it uninstalls a lab install", () => {
    expect(uninstall).toMatch(/if \(\$LabData\) \{[\s\S]*?\$env:MUSE4AI_TEST = '1'[\s\S]*?\$env:MUSE4AI_DATA = \$LabData/);
  });
});
