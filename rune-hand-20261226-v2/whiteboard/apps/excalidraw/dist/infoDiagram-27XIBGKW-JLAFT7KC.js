import {
  selectSvgElement
} from "./chunk-OLIMQMHW.js";
import {
  parse
} from "./chunk-KQQ64ZOU.js";
import "./chunk-Z35J4ZDR.js";
import "./chunk-EVWAS7KJ.js";
import "./chunk-2WYDJMF6.js";
import "./chunk-RTRV75CF.js";
import "./chunk-RE7FFCVP.js";
import "./chunk-KO7K4V6X.js";
import "./chunk-Y6FVQLCV.js";
import "./chunk-GGQHUDS6.js";
import "./chunk-B7FYIVRC.js";
import "./chunk-G5ZB2ANE.js";
import "./chunk-6V5UXX44.js";
import "./chunk-AOVZ2JYK.js";
import "./chunk-7GSGXW6R.js";
import "./chunk-CT24TEGU.js";
import "./chunk-MBEJYRA7.js";
import "./chunk-UUB7A2ZQ.js";
import {
  configureSvgSize
} from "./chunk-FSFCYDTP.js";
import {
  log
} from "./chunk-BA6BTBK7.js";
import {
  __name
} from "./chunk-24SJXXDX.js";
import "./chunk-PIRHQTI4.js";

// node_modules/mermaid/dist/chunks/mermaid.core/infoDiagram-27XIBGKW.mjs
var parser = {
  parse: /* @__PURE__ */ __name(async (input) => {
    const ast = await parse("info", input);
    log.debug(ast);
  }, "parse")
};
var DEFAULT_INFO_DB = {
  version: "11.17.2" + (true ? "" : "-tiny")
};
var getVersion = /* @__PURE__ */ __name(() => DEFAULT_INFO_DB.version, "getVersion");
var db = {
  getVersion
};
var draw = /* @__PURE__ */ __name((text, id, version) => {
  log.debug("rendering info diagram\n" + text);
  const svg = selectSvgElement(id);
  configureSvgSize(svg, 100, 400, true);
  const group = svg.append("g");
  group.append("text").attr("x", 100).attr("y", 40).attr("class", "version").attr("font-size", 32).style("text-anchor", "middle").text(`v${version}`);
}, "draw");
var renderer = { draw };
var diagram = {
  parser,
  db,
  renderer
};
export {
  diagram
};
