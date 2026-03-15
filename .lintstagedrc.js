import path from "path";

const buildEslintCommand = (filenames) =>
    `eslint ${filenames
        .map((f) => path.relative(process.cwd(), f))
        .join(' ')}`;

const buildPrettierCommand = (filenames) =>
    `prettier --write ${filenames.join(' ')}`;

module.exports = {
    '*.{js,ts}': [buildEslintCommand, buildPrettierCommand],
    '*.{json,css,md}': [buildPrettierCommand],
};