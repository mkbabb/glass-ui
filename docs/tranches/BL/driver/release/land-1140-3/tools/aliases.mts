// The packages the 11.4.0 rows move to, resolved from part 1's pkgs/ (land-1140/pkgs) (each tarball
// checked against the lock's integrity line), since the trees' node_modules links to the
// main checkout's (keyframes.js 6.0.0, value.js 4.0.0, no @mkbabb/fourier) and is never
// installed into.
const P = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140/pkgs/node_modules/@mkbabb";
export const aliases = [
    { find: /^@mkbabb\/keyframes\.js$/, replacement: `${P}/keyframes.js/dist/keyframes.js` },
    { find: /^@mkbabb\/value\.js\/(.+)$/, replacement: `${P}/value.js/dist/subpaths/$1.js` },
    { find: /^@mkbabb\/fourier$/, replacement: `${P}/fourier/dist/index.js` },
    { find: /^@mkbabb\/fourier\/client$/, replacement: `${P}/fourier/dist/client.js` },
];
