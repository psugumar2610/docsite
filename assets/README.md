# Asset workflow

The current template serves the logo, favicon, and illustrations directly from `static/images/` so customers can replace them without a build pipeline. Hugo's `assets/` directory is available for future processed resources such as bundled fonts or Sass; files placed there are not published automatically. Keep customer-editable images in `static/` unless you intentionally add a Hugo resource pipeline.
