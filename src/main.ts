import { promises } from "node:fs";
import { getBaseColors } from "./colors/base";
import { getGitLensColors } from "./colors/extensions/gitlens";
import { getJupyterNotebookColors } from "./colors/extensions/jupyter-notebook";
import { getSemanticColors } from "./semantic-colors";
import { ColorContrast, ColorScheme } from "./shared";
import { getBaseTokenColors } from "./token-colors/base";
import { getCColors } from "./token-colors/languages/c";
import { getCSSColors } from "./token-colors/languages/css";
import { getCucumberColors } from "./token-colors/languages/cucumber";
import { getGolangColors } from "./token-colors/languages/golang";
import { getJavaColors } from "./token-colors/languages/java";
import { getJSTSColors } from "./token-colors/languages/js-ts";
import { getJsonColors } from "./token-colors/languages/json";
import { getLatexColors } from "./token-colors/languages/latex";
import { getLispColors } from "./token-colors/languages/lisp";
import { getMakefileColors } from "./token-colors/languages/makefile";
import { getMarkUpDownColors } from "./token-colors/languages/mark-up-down";
import { getPowershellColors } from "./token-colors/languages/powershell";
import { getPythonColors } from "./token-colors/languages/python";
import { getReasonMLColors } from "./token-colors/languages/reason-ml";
import { getShellColors } from "./token-colors/languages/shell";
import { getXMLHTMLColors } from "./token-colors/languages/xml-html";

const variants: Array<[ColorScheme, ColorContrast]> = [
    ["dark", "hard"],
    ["dark", "medium"],
    ["dark", "soft"],
    ["light", "hard"],
    ["light", "medium"],
    ["light", "soft"],
];

const getName = (scheme: ColorScheme, contrast: ColorContrast) =>
    `Gruvbox ${scheme[0].toUpperCase()}${scheme.slice(1)} ${contrast[0].toUpperCase()}${contrast.slice(1)}`;

const generateJson = (scheme: ColorScheme, contrast: ColorContrast) => {
    return {
        $schema: "vscode://schemas/color-theme",
        name: getName(scheme, contrast),
        type: scheme,
        semanticHighlighting: true,
        tokenColors: [
            ...getBaseTokenColors(scheme, contrast),
            ...getPythonColors(scheme, contrast),
            ...getShellColors(scheme, contrast),
            ...getCColors(scheme, contrast),
            ...getMakefileColors(scheme, contrast),
            ...getJavaColors(scheme, contrast),
            ...getLispColors(scheme, contrast),
            ...getMarkUpDownColors(scheme, contrast),
            ...getJsonColors(scheme, contrast),
            ...getCSSColors(scheme, contrast),
            ...getXMLHTMLColors(scheme, contrast),
            ...getJSTSColors(scheme, contrast),
            ...getGolangColors(scheme, contrast),
            ...getCucumberColors(scheme, contrast),
            ...getReasonMLColors(scheme, contrast),
            ...getPowershellColors(scheme, contrast),
            ...getLatexColors(scheme, contrast),
        ],
        colors: {
            ...getBaseColors(scheme, contrast),
            ...getJupyterNotebookColors(scheme, contrast),
            ...getGitLensColors(scheme, contrast),
        },
        semanticTokenColors: getSemanticColors(scheme),
    };
};

const run = async () => {
    await Promise.all(
        variants.map(async ([scheme, contrast]) =>
            promises.writeFile(
                `./themes/gruvbox-${scheme}-${contrast}.json`,
                JSON.stringify(generateJson(scheme, contrast), undefined, "\t"),
            ),
        ),
    );
    console.log("Themes generated successfully\n");
};

run();
