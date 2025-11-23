// GNOME 49+ ESM extension
import Gio from "gi://Gio";
import GLib from "gi://GLib";
import * as Main from "resource:///org/gnome/shell/ui/main.js";
import { Extension } from "resource:///org/gnome/shell/extensions/extension.js";

export default class Fcitx5OverviewReset extends Extension {
  constructor(metadata) {
    super(metadata);
    this._shownId = null;
    this._hiddenId = null;
    this._savedIM = null;
    this._defaultIM = "keyboard-us"; // <-- change to your preferred default (run `fcitx5-remote -n` to see the exact string)
  }

  // Run argv and return trimmed stdout (UTF-8); no shell quoting issues.
  _runCmd(argv) {
    try {
      const proc = new Gio.Subprocess({
        argv,
        flags: Gio.SubprocessFlags.STDOUT_PIPE | Gio.SubprocessFlags.STDERR_SILENCE,
      });
      proc.init(null);
      const [, out] = proc.communicate_utf8(null, null);
      return (out || "").trim();
    } catch (e) {
      log(`fcitx5-overview-reset: runCmd error: ${e}`);
      return "";
    }
  }

  _getCurrentIM() {
    return this._runCmd(["fcitx5-remote", "-n"]);
  }

  _switchIM(im) {
    if (!im) return;
    try {
      // Async spawn via argv; search PATH
      GLib.spawn_async(
        null,
        ["fcitx5-remote", "-s", im],
        null,
        GLib.SpawnFlags.SEARCH_PATH,
        null
      );
    } catch (e) {
      log(`fcitx5-overview-reset: switchIM error: ${e}`);
    }
  }

  _fcitxRemoteAvailable() {
    // `which` is fine; cheap and avoids extra Gio plumbing
    const res = this._runCmd(["bash", "-lc", "command -v fcitx5-remote || true"]);
    return !!res;
  }

  enable() {
    if (!this._fcitxRemoteAvailable()) {
      log("fcitx5-overview-reset: fcitx5-remote not found in PATH; extension will be inert.");
      return;
    }

    this._shownId = Main.overview.connect("shown", () => {
      this._savedIM = this._getCurrentIM(); // may be empty if fcitx5 isn’t ready
      if (this._savedIM && this._savedIM !== this._defaultIM)
        this._switchIM(this._defaultIM);
    });

    this._hiddenId = Main.overview.connect("hidden", () => {
      if (this._savedIM) {
        const now = this._getCurrentIM();
        if (now !== this._savedIM)
          this._switchIM(this._savedIM);
      }
      this._savedIM = null;
    });
  }

  disable() {
    if (this._shownId) {
      Main.overview.disconnect(this._shownId);
      this._shownId = null;
    }
    if (this._hiddenId) {
      Main.overview.disconnect(this._hiddenId);
      this._hiddenId = null;
    }
    this._savedIM = null;
  }
}

