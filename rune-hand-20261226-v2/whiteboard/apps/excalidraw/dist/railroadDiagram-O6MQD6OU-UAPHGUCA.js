import {
  db,
  getStyles,
  renderer
} from "./chunk-QDZJ2TAV.js";
import {
  populateCommonDb
} from "./chunk-OTQSAI7W.js";
import "./chunk-OLIMQMHW.js";
import {
  MermaidParseError
} from "./chunk-KQQ64ZOU.js";
import "./chunk-Z35J4ZDR.js";
import "./chunk-EVWAS7KJ.js";
import "./chunk-2WYDJMF6.js";
import "./chunk-RTRV75CF.js";
import "./chunk-RE7FFCVP.js";
import "./chunk-KO7K4V6X.js";
import "./chunk-Y6FVQLCV.js";
import {
  createRailroadServices
} from "./chunk-GGQHUDS6.js";
import "./chunk-B7FYIVRC.js";
import "./chunk-G5ZB2ANE.js";
import "./chunk-6V5UXX44.js";
import "./chunk-AOVZ2JYK.js";
import "./chunk-7GSGXW6R.js";
import "./chunk-CT24TEGU.js";
import "./chunk-MBEJYRA7.js";
import "./chunk-UUB7A2ZQ.js";
import "./chunk-FSFCYDTP.js";
import {
  log
} from "./chunk-BA6BTBK7.js";
import {
  __name
} from "./chunk-24SJXXDX.js";
import "./chunk-PIRHQTI4.js";

// node_modules/mermaid/dist/chunks/mermaid.core/railroadDiagram-O6MQD6OU.mjs
var langiumParser = createRailroadServices().Railroad.parser.LangiumParser;
var transformExpression = /* @__PURE__ */ __name((expr) => {
  switch (expr.$type) {
    case "RailroadTerminalExpr":
      return {
        type: "terminal",
        value: expr.value
      };
    case "RailroadNonTerminalExpr":
      return {
        type: "nonterminal",
        name: expr.name
      };
    case "RailroadSpecialExpr":
      return {
        type: "special",
        text: expr.text
      };
    case "RailroadSequenceExpr": {
      const elements = expr.elements.map(transformExpression);
      return elements.length === 1 ? elements[0] : { type: "sequence", elements };
    }
    case "RailroadChoiceExpr": {
      const alternatives = expr.alternatives.map(transformExpression);
      return alternatives.length === 1 ? alternatives[0] : { type: "choice", alternatives };
    }
    case "RailroadOptionalExpr":
      return {
        type: "optional",
        element: transformExpression(expr.element)
      };
    case "RailroadOneOrMoreExpr":
      return {
        type: "repetition",
        element: transformExpression(expr.element),
        min: 1,
        max: Infinity
      };
    case "RailroadZeroOrMoreExpr":
      return {
        type: "repetition",
        element: transformExpression(expr.element),
        min: 0,
        max: Infinity
      };
    default:
      throw new Error(`Unsupported railroad expression: ${expr.$type}`);
  }
}, "transformExpression");
var transformRule = /* @__PURE__ */ __name((rule) => {
  return {
    name: rule.name,
    definition: transformExpression(rule.definition)
  };
}, "transformRule");
var populateDb = /* @__PURE__ */ __name((ast) => {
  populateCommonDb(ast, db);
  if (ast.title) {
    db.setTitle(ast.title);
  }
  ast.rules.map((rule) => db.addRule(transformRule(rule)));
}, "populateDb");
var parser = {
  parse: /* @__PURE__ */ __name((input) => {
    db.clear();
    log.debug("[Railroad Parser] Starting Langium parse");
    const result = langiumParser.parse(input);
    if (result.lexerErrors.length > 0 || result.parserErrors.length > 0) {
      throw new MermaidParseError(result);
    }
    const ast = result.value;
    log.debug("[Railroad Parser] Parsed rules:", ast.rules.length);
    populateDb(ast);
    log.debug("[Railroad Parser] Parse complete");
  }, "parse"),
  parser: {
    yy: db
  }
};
var diagram = {
  parser,
  db,
  renderer,
  styles: getStyles
};
var railroadDiagram_default = diagram;
export {
  railroadDiagram_default as default,
  diagram
};
