const { src, dest, watch, parallel, series } = require("gulp");
const sass = require("gulp-sass")(require("sass"));
const autoprefixer = require("autoprefixer");
const gulpAutoprefixer = require("gulp-autoprefixer");
const postcss = require("gulp-postcss");
const cssnano = require("cssnano");
const browsersync = require("browser-sync").create();
const fileinclude = require("gulp-file-include");
const useref = require("gulp-useref");
const gulpIf = require("gulp-if");
const terser = require("gulp-terser");
const cached = require("gulp-cached");
const { deleteAsync } = require("del");

// ✅ Clean paths: no leading ./ in src
const paths = {
  src: {
    base: "src",
    html: "src/**/*.html",
    partials: "src/partials/**/*",
    solution:"src/solution/**/*",
    css: "src/assests/css/**/*",
    js: "src/assests/js/**/*",
    images: "src/assests/images/**/*",
    i18n: "src/i18n/**/*",
  },
  dist: {
    base: "dist",
    css: "dist/assests/css",
    js: "dist/assests/js",
    images: "dist/assests/images",
    i18n: "dist/i18n",
  },
  temp: {
    base: ".temp",
  },
};


const browserSync = require('browser-sync').create();

function serve() {
  browserSync.init({
    server: {
      baseDir: "./dist"   // ya jo bhi aapka folder ho
    },
    port: 3000,
    host: "0.0.0.0",       // ye jaruri hai
    open: false
  });

  watch("src/**/*.html", series(html, browserSync.reload));
  watch("src/**/*.scss", series(css, browserSync.reload));
}

exports.serve = serve;

// HTML with partials
function html() {
  return src([paths.src.html, "!src/partials/**/*"])
    .pipe(fileinclude({ prefix: "@@", basepath: "@file" }))
    .pipe(useref())
    .pipe(cached())
    .pipe(gulpIf("*.css", postcss([autoprefixer(), cssnano()])))
    .pipe(gulpIf("*.js", terser()))
    .pipe(dest(paths.dist.base))
    .pipe(browsersync.stream());
}

// HTML with solution
function solution() {
  return src([paths.src.html, "!src/solution/**/*"])
    .pipe(fileinclude({ prefix: "@@", basepath: "@file" }))
    .pipe(useref())
    .pipe(cached())
    .pipe(gulpIf("*.css", postcss([autoprefixer(), cssnano()])))
    .pipe(gulpIf("*.js", terser()))
    .pipe(dest(paths.dist.base))
    .pipe(browsersync.stream());
}

// HTML with learn
function learn() {
  return src([paths.src.html, "!src/learn/**/*"])
    .pipe(fileinclude({ prefix: "@@", basepath: "@file" }))
    .pipe(useref())
    .pipe(cached())
    .pipe(gulpIf("*.css", postcss([autoprefixer(), cssnano()])))
    .pipe(gulpIf("*.js", terser()))
    .pipe(dest(paths.dist.base))
    .pipe(browsersync.stream());
}

// HTML with Dashboard
function dashboard() {
  return src([paths.src.html, "!src/dashboard/**/*"])
    .pipe(fileinclude({ prefix: "@@", basepath: "@file" }))
    .pipe(useref())
    .pipe(cached())
    .pipe(gulpIf("*.css", postcss([autoprefixer(), cssnano()])))
    .pipe(gulpIf("*.js", terser()))
    .pipe(dest(paths.dist.base))
    .pipe(browsersync.stream());
}

// Static asset tasks
function css() {
  return src(paths.src.css).pipe(dest(paths.dist.css));
}
function js() {
  return src(paths.src.js).pipe(dest(paths.dist.js));
}
function images() {
  return src(paths.src.images, { encoding: false }).pipe(dest(paths.dist.images));
}

function i18nFiles() {
  return src(paths.src.i18n).pipe(dest(paths.dist.i18n));
}

// Clean
function cleanDist() {
  return deleteAsync(paths.dist.base);
}
function cleanTemp() {
  return deleteAsync(paths.temp.base);
}

function fileincludeTask() {
  return src([paths.src.html, `!${paths.src.partials}`])
    .pipe(fileinclude({ prefix: "@@", basepath: "@file" }))
    .pipe(cached())
    .pipe(dest(paths.temp.base));
}
function browsersyncServe(cb) {
  browsersync.init({
    server: {
      baseDir: [paths.temp.base, paths.src.base],
    },
  });
  cb();
}
function syncReload(cb) {
  browsersync.reload();
  cb();
}

// Watch
function watchTask() {
  watch(paths.src.html, series(fileincludeTask, syncReload));
  watch(paths.src.css, series(css, syncReload));
  watch(paths.src.images, series(images, syncReload));
  watch(paths.src.js, series(js, syncReload));
  watch(paths.src.i18n, series(i18nFiles, syncReload));
}

// Exports
exports.default = series(fileincludeTask, browsersyncServe, watchTask );
exports.build = series(cleanDist, parallel(html,solution,learn,dashboard, css, js, images, i18nFiles), cleanTemp);
