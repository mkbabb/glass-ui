// keyframes.js 6.6.1 and value.js 4.3.0, the versions the 11.4.0 stack's lock pins (BM-3's
// peer move), resolved from this lane's pkgs/: the tree's node_modules links to the main
// checkout's 6.0.0 and 4.0.0 and is never installed into.
const P = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/shape-1140/pkgs/node_modules/@mkbabb";
export const aliases = [
    { find: /^@mkbabb\/keyframes\.js$/, replacement: `${P}/keyframes.js/dist/keyframes.js` },
    { find: /^@mkbabb\/value\.js\/(.+)$/, replacement: `${P}/value.js/dist/subpaths/$1.js` },
];
