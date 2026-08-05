# RTL Fix Architecture

This document describes the internal architecture of RTL Fix.

---

# Overview

RTL Fix is built around a modular architecture.

Each responsibility is isolated into its own module.

This makes the extension:

- Easy to maintain
- Easy to extend
- Easy to debug

---

# Folder Structure

```
src/

├── assets/
│   ├── icons/
│   └── images/

├── background/

├── content/

├── dashboard/

├── popup/

├── profiles/

├── services/

├── shared/

└── utils/
```

---

# Core Modules

## Content Script

Responsible for:

- Detecting supported websites
- Loading CSS
- Applying RTL fixes

Main file:

```
src/content/content.js
```

---

## Background

Responsible for:

- Extension lifecycle
- Toolbar icon
- Global synchronization
- Communication

Main file:

```
src/background/background.js
```

---

## Popup

Responsible for:

- Quick enable / disable
- Current website information
- Dashboard shortcut

Folder:

```
src/popup/
```

---

## Dashboard

Responsible for:

- Website management
- Search
- Add / Edit / Delete
- Toast notifications

Folder:

```
src/dashboard/
```

---

## Storage Service

Responsible for all local storage operations.

Examples:

- Websites
- Enabled sites
- Extension state

Main file:

```
src/services/storage.js
```

---

## Site Manager

Responsible for detecting the current website.

Main file:

```
src/services/siteManager.js
```

---

## Style Loader

Loads CSS dynamically.

Main file:

```
src/services/styleLoader.js
```

---

## Profile Registry

Keeps track of available website profiles.

Main file:

```
src/services/profileRegistry.js
```

---

# Profiles

Each supported website has its own profile.

Example:

```
basicProfile.js

deepseekProfile.js
```

A profile contains:

- Website identifier
- CSS file
- Runtime behavior

---

# Assets

Icons

```
src/assets/icons/
```

Images

```
src/assets/images/
```

---

# Shared

Shared constants and reusable values.

```
src/shared/
```

---

# Utils

Reusable helper functions.

```
src/utils/
```

---

# Data Flow

```
Browser

↓

Background

↓

Content Script

↓

Site Manager

↓

Profile

↓

Style Loader

↓

Injected CSS
```

---

# Design Principles

- Modular
- Maintainable
- Reusable
- Extensible
- Lightweight

---

# Future Improvements

- Firefox support

- Website profile editor

- Import / Export settings

- Profile marketplace

- Cloud synchronization

- Theme customization