# Jeong Lab of Population Genomics — development website

V8 prototype. The current site is for design and CMS testing, not an official lab website.

## How it works

GitHub Pages builds this repository with its bundled Jekyll. No paid service, custom server, JavaScript framework or local installation is needed. Pages CMS edits the content files and commits changes to GitHub. Deployment uses the existing main-branch Pages configuration. Internal links and image fields use Jekyll's relative_url filter to accommodate project and organization site URLs.

## Where things live

- index.md: homepage text, research themes, three images and news category descriptions.
- _publications/ and _news/: individual content entries.
- research.md, people.md, resources.md, join.md: starter pages.
- _data/site.yml: public contact details, affiliation and approved university logo.
- images/: uploaded and illustrative media.
- .pages.yml: browser editing forms.
- _layouts/, _includes/, assets/css/site.css: reusable design.
- USER_GUIDE.md: editor instructions.

## Before launch

Replace all illustrative images and examples with approved content; verify the public PI email, official logo, permissions, current publication metadata, and public page text. The development flag sets a noindex directive, not access control: this repository and website are public. Never upload private or unpublished information.

After moving to the lab organization, verify Pages settings, authorize Pages CMS on the destination repository, invite collaborators and retest the content-to-deployment path. Keep URLs relative; do not hardcode the temporary repository prefix. Rich-text inline images may need project-aware URLs; use the dedicated image and photo album fields for portable images.

The wordmark uses a local system font stack (Source Sans 3 if installed, then Helvetica Neue, Arial). Headings use Georgia and body text Arial. No external font or image dependencies.

## Subpages

Research areas, people and news are Jekyll output collections with stable filename-based URLs. The Research and People directories and homepage research themes are generated from collection records; publications and members reference research-area basenames. No external database or JavaScript framework is required. The news board uses small local JavaScript for search, sorting, category filtering and pagination; all article links remain readable without JavaScript. A research archive flag retains a direct page while removing it from directories. See USER_GUIDE.md for editorial workflows.
