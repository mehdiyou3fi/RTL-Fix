# 🌐 RTL Fix

A lightweight and modular browser extension that adds better
Right-to-Left (RTL) support to websites that do not properly support RTL
languages.

RTL Fix allows users to enable RTL support globally or configure it
individually for supported websites.

------------------------------------------------------------------------

## ✨ Features

-   🌍 Universal RTL support
-   🎯 Global RTL enable/disable
-   🌐 Website-specific RTL control
-   📂 Built-in website profiles
-   ⚡ Lightweight and fast
-   🧩 Modular architecture
-   🎨 Modern dashboard
-   💾 Persistent settings
-   🔄 Live updates without browser restart
-   🛠 Easy to extend with new website profiles
-   🔘 Toolbar icon reflects the current extension state

------------------------------------------------------------------------

## 🌐 Supported Websites

RTL Fix currently includes built-in support for:

-   DeepSeek

Additional websites can be added manually through the dashboard.

------------------------------------------------------------------------

## 🖼️ Screenshots

Screenshots will be added as the interface evolves.

------------------------------------------------------------------------

## 🚀 Installation

### Chrome / Chromium

1.  Download or clone the repository.
2.  Open Chrome and go to `chrome://extensions`.
3.  Enable **Developer mode**.
4.  Click **Load unpacked**.
5.  Select the project directory.

### Firefox

The Firefox version is published through Mozilla Add-ons. The Firefox
release package is also available from the GitHub Releases page.

------------------------------------------------------------------------

## 📦 Project Structure

``` text
RTL-Fix/
├── src/
│   ├── assets/icons/
│   │   ├── disabled/
│   │   └── enabled/
│   ├── background/
│   ├── content/
│   ├── dashboard/
│   ├── popup/
│   ├── profiles/
│   ├── services/
│   ├── shared/
│   └── utils/
├── manifest.json
├── INSTALL.md
├── ARCHITECTURE.md
└── README.md
```

------------------------------------------------------------------------

## 🧩 Architecture

RTL Fix uses a modular architecture built around:

-   **Background service** --- extension-level background functionality.
-   **Content script** --- applies RTL behavior to web pages.
-   **Popup** --- provides quick control for the current website.
-   **Dashboard** --- manages website-specific settings.
-   **Profiles** --- contain website-specific RTL rules and styles.
-   **Services** --- handle storage, profiles, website management, and
    style loading.
-   **Utilities** --- provide reusable helpers and constants.

This structure makes it easy to add support for new websites without
changing the core RTL engine.

See `ARCHITECTURE.md` for more details.

------------------------------------------------------------------------

## ⚙️ How It Works

### Global RTL

Global RTL support can be enabled or disabled from the extension
controls.

### Website-specific RTL

Websites can be managed individually from the dashboard. Users can add a
hostname and control its RTL behavior independently.

### Website Profiles

Some websites need additional rules beyond a simple RTL direction.
Built-in profiles provide those website-specific adjustments.

Currently, DeepSeek has a dedicated profile.

------------------------------------------------------------------------

## 🛠 Development

### Requirements

-   Google Chrome or a Chromium-based browser
-   Git
-   A modern code editor such as VS Code

### Clone the repository

``` bash
git clone https://github.com/mehdiyou3fi/RTL-Fix.git
cd RTL-Fix
```

### Load the extension

Open:

``` text
chrome://extensions
```

Enable **Developer mode**, choose **Load unpacked**, and select the
repository directory.

After source changes, reload the extension from the Extensions page when
necessary.

------------------------------------------------------------------------

## 🧪 Validation

Useful checks before a release:

``` bash
python -m json.tool manifest.json
```

``` bash
node --check src/dashboard/websiteList.js
```

``` bash
git diff --check
```

------------------------------------------------------------------------

## 📦 Release Archives

Chrome archive:

``` bash
git archive --format=zip --output=RTL-Fix-Chrome.zip develop
```

Firefox archive:

``` bash
git archive --format=zip --output=RTL-Fix-Firefox.zip firefox
```

Release archives are ignored by Git and are not stored as regular
repository files.

------------------------------------------------------------------------

## 🗺️ Roadmap

### Version 1.0

-   [x] Universal RTL engine
-   [x] Dashboard
-   [x] Popup
-   [x] Website Manager
-   [x] Built-in Profiles
-   [x] Modern Toast Notifications
-   [x] Toolbar State Icon
-   [x] Chrome release
-   [x] Firefox release
-   [x] Basic documentation
-   [ ] Additional website profiles

### Future Versions

-   [ ] More built-in website profiles
-   [ ] Import / export settings
-   [ ] Cloud backup
-   [ ] Automatic website detection
-   [ ] Community profile library
-   [ ] Improved compatibility with complex web applications

------------------------------------------------------------------------

## 🤝 Contributing

Contributions, bug reports, feature requests, and pull requests are
welcome.

To contribute:

1.  Fork the repository.
2.  Create a feature branch.
3.  Make your changes.
4.  Test the extension locally.
5.  Commit your changes.
6.  Open a pull request.

Please keep changes modular and avoid unnecessary dependencies.

------------------------------------------------------------------------

## 🔐 Privacy

RTL Fix does not require an external backend for its core functionality.

Extension settings are stored locally using the browser's extension
storage system.

The extension is designed to modify webpage presentation and RTL
behavior without requiring user accounts or external services.

------------------------------------------------------------------------

## 📄 License

This project is licensed under the **MIT License**.

See the `LICENSE` file for the complete license text.

------------------------------------------------------------------------

## 👨‍💻 Author

**Mehdi Yousefi**

GitHub: https://github.com/mehdiyou3fi

------------------------------------------------------------------------

⭐ If RTL Fix is useful to you, consider giving the project a star.
