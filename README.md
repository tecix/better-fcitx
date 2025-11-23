# Better Fcitx

**Better Fcitx** is a GNOME Shell extension that improves the integration of the Fcitx input method framework with the GNOME desktop environment.


## Features

*   **Input Source Management**: Improves the handling of input source switching when entering GNOME Overview.

## Installation

### Manual Installation

1.  Download the extension source code.
2.  Copy the `better-fcitx@leonix` folder to your local extensions directory:
    ```bash
    mkdir -p ~/.local/share/gnome-shell/extensions
    cp -r better-fcitx@leonix ~/.local/share/gnome-shell/extensions/
    ```
3.  Restart GNOME Shell:
    *   Press `Alt` + `F2` --> Type `r` and press `Enter`.
    *   On Wayland, you may need to log out and log back in.
4.  Enable the extension using **GNOME Extensions** app.

## Usage

Once enabled, the extension will automatically take effect. You should see the improved Fcitx indicator in your system tray or top bar.

## Credits

*   **Author**: leonix
*   **Inspiration**: This work is inspired by the `better-ibus` extension.

## License

MIT
