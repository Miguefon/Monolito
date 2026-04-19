import {
  MAT_SELECT_CONFIG,
  MAT_SELECT_SCROLL_STRATEGY,
  MAT_SELECT_SCROLL_STRATEGY_PROVIDER,
  MAT_SELECT_SCROLL_STRATEGY_PROVIDER_FACTORY,
  MAT_SELECT_TRIGGER,
  MatSelect,
  MatSelectChange,
  MatSelectModule,
  MatSelectTrigger
} from "./chunk-W63CMU6Y.js";
import "./chunk-7OPGC36X.js";
import "./chunk-C5WK6PNZ.js";
import "./chunk-XA3EVXH3.js";
import "./chunk-7LONISME.js";
import {
  MatError,
  MatFormField,
  MatHint,
  MatLabel,
  MatPrefix,
  MatSuffix
} from "./chunk-2KFJ6TQL.js";
import "./chunk-6OFRX5NN.js";
import "./chunk-ELPUGQ5D.js";
import {
  MatOptgroup,
  MatOption
} from "./chunk-4TMM3C5E.js";
import "./chunk-CIBLXKCH.js";
import "./chunk-P653AY4W.js";
import "./chunk-GMRZBV4F.js";
import "./chunk-GHYCIO3I.js";
import "./chunk-TBQKYKCK.js";
import "./chunk-ZUGEXMLH.js";
import "./chunk-OX3NRC6A.js";
import "./chunk-M4E56FZJ.js";
import "./chunk-BTWESOCV.js";
import "./chunk-VENV3F3G.js";
import "./chunk-L2BZS5YT.js";
import "./chunk-OOXA3FPM.js";
import "./chunk-UWSCTLHJ.js";
import "./chunk-5EG33CFQ.js";
import "./chunk-GYKJBW56.js";
import "./chunk-J3PSQ3UW.js";
import "./chunk-H4AMKKG6.js";
import "./chunk-DWSJPAES.js";
import "./chunk-YO4ICCDZ.js";
import "./chunk-DXBJWLB2.js";
import "./chunk-IKEQJPZS.js";
import "./chunk-SF5KF7HT.js";
import "./chunk-WDMUDEB6.js";

// node_modules/@angular/material/fesm2022/select.mjs
var matSelectAnimations = {
  // Represents
  // trigger('transformPanel', [
  //   state(
  //     'void',
  //     style({
  //       opacity: 0,
  //       transform: 'scale(1, 0.8)',
  //     }),
  //   ),
  //   transition(
  //     'void => showing',
  //     animate(
  //       '120ms cubic-bezier(0, 0, 0.2, 1)',
  //       style({
  //         opacity: 1,
  //         transform: 'scale(1, 1)',
  //       }),
  //     ),
  //   ),
  //   transition('* => void', animate('100ms linear', style({opacity: 0}))),
  // ])
  /** This animation transforms the select's overlay panel on and off the page. */
  transformPanel: {
    type: 7,
    name: "transformPanel",
    definitions: [
      {
        type: 0,
        name: "void",
        styles: {
          type: 6,
          styles: { opacity: 0, transform: "scale(1, 0.8)" },
          offset: null
        }
      },
      {
        type: 1,
        expr: "void => showing",
        animation: {
          type: 4,
          styles: {
            type: 6,
            styles: { opacity: 1, transform: "scale(1, 1)" },
            offset: null
          },
          timings: "120ms cubic-bezier(0, 0, 0.2, 1)"
        },
        options: null
      },
      {
        type: 1,
        expr: "* => void",
        animation: {
          type: 4,
          styles: { type: 6, styles: { opacity: 0 }, offset: null },
          timings: "100ms linear"
        },
        options: null
      }
    ],
    options: {}
  }
};
export {
  MAT_SELECT_CONFIG,
  MAT_SELECT_SCROLL_STRATEGY,
  MAT_SELECT_SCROLL_STRATEGY_PROVIDER,
  MAT_SELECT_SCROLL_STRATEGY_PROVIDER_FACTORY,
  MAT_SELECT_TRIGGER,
  MatError,
  MatFormField,
  MatHint,
  MatLabel,
  MatOptgroup,
  MatOption,
  MatPrefix,
  MatSelect,
  MatSelectChange,
  MatSelectModule,
  MatSelectTrigger,
  MatSuffix,
  matSelectAnimations
};
//# sourceMappingURL=@angular_material_select.js.map
