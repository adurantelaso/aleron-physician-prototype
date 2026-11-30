// Critical risks: 3-column layout leading with one governing relative standing vs. a healthy
// peer of the same age and sex (or carrier relative odds when a monogenic variant overrides a
// population calculator), followed by driving problems and any material model caveat.
import { esc } from './html.js?v=html-1';
import { assessmentHeading, chevron, navLink } from './assessmentViewParts.js?v=plan-1';
import { say, sayTail } from './planView.js?v=amd-1';
import { assessmentRisks } from './assessmentRiskRules.js?v=amd-2';
import { clinicalWords, familyLimit } from './assessmentInventory.js?v=amd-2';

// Healthy age-and-sex peer baselines computed from engine/models/prevent_baseline
// and engine/models/qdiabetes_baseline (BMI 23 kg/m2, SBP 115 mmHg, TC 170 mg/dL,
// HDL 55/62 mg/dL, eGFR 95 mL/min/1.73m2, HbA1c 36 mmol/mol, non-smoker, untreated).
const PREVENT_PEER = {"male":{"30":{"prevent-total-cvd-10y":0.38,"prevent-ascvd-10y":0.27,"prevent-hf-10y":0.12,"prevent-total-cvd-30y":2.83,"prevent-ascvd-30y":1.94,"prevent-hf-30y":1.04},"31":{"prevent-total-cvd-10y":0.41,"prevent-ascvd-10y":0.3,"prevent-hf-10y":0.14,"prevent-total-cvd-30y":3.14,"prevent-ascvd-30y":2.13,"prevent-hf-30y":1.17},"32":{"prevent-total-cvd-10y":0.45,"prevent-ascvd-10y":0.32,"prevent-hf-10y":0.15,"prevent-total-cvd-30y":3.47,"prevent-ascvd-30y":2.33,"prevent-hf-30y":1.31},"33":{"prevent-total-cvd-10y":0.49,"prevent-ascvd-10y":0.35,"prevent-hf-10y":0.17,"prevent-total-cvd-30y":3.83,"prevent-ascvd-30y":2.55,"prevent-hf-30y":1.47},"34":{"prevent-total-cvd-10y":0.54,"prevent-ascvd-10y":0.38,"prevent-hf-10y":0.18,"prevent-total-cvd-30y":4.22,"prevent-ascvd-30y":2.78,"prevent-hf-30y":1.64},"35":{"prevent-total-cvd-10y":0.59,"prevent-ascvd-10y":0.41,"prevent-hf-10y":0.2,"prevent-total-cvd-30y":4.64,"prevent-ascvd-30y":3.03,"prevent-hf-30y":1.82},"36":{"prevent-total-cvd-10y":0.64,"prevent-ascvd-10y":0.44,"prevent-hf-10y":0.22,"prevent-total-cvd-30y":5.08,"prevent-ascvd-30y":3.29,"prevent-hf-30y":2.03},"37":{"prevent-total-cvd-10y":0.7,"prevent-ascvd-10y":0.48,"prevent-hf-10y":0.25,"prevent-total-cvd-30y":5.56,"prevent-ascvd-30y":3.57,"prevent-hf-30y":2.25},"38":{"prevent-total-cvd-10y":0.76,"prevent-ascvd-10y":0.52,"prevent-hf-10y":0.27,"prevent-total-cvd-30y":6.06,"prevent-ascvd-30y":3.87,"prevent-hf-30y":2.48},"39":{"prevent-total-cvd-10y":0.83,"prevent-ascvd-10y":0.56,"prevent-hf-10y":0.3,"prevent-total-cvd-30y":6.6,"prevent-ascvd-30y":4.18,"prevent-hf-30y":2.74},"40":{"prevent-total-cvd-10y":0.91,"prevent-ascvd-10y":0.61,"prevent-hf-10y":0.33,"prevent-total-cvd-30y":7.16,"prevent-ascvd-30y":4.5,"prevent-hf-30y":3.02},"41":{"prevent-total-cvd-10y":0.99,"prevent-ascvd-10y":0.66,"prevent-hf-10y":0.37,"prevent-total-cvd-30y":7.76,"prevent-ascvd-30y":4.84,"prevent-hf-30y":3.31},"42":{"prevent-total-cvd-10y":1.08,"prevent-ascvd-10y":0.72,"prevent-hf-10y":0.41,"prevent-total-cvd-30y":8.38,"prevent-ascvd-30y":5.2,"prevent-hf-30y":3.63},"43":{"prevent-total-cvd-10y":1.18,"prevent-ascvd-10y":0.78,"prevent-hf-10y":0.45,"prevent-total-cvd-30y":9.04,"prevent-ascvd-30y":5.57,"prevent-hf-30y":3.97},"44":{"prevent-total-cvd-10y":1.29,"prevent-ascvd-10y":0.84,"prevent-hf-10y":0.5,"prevent-total-cvd-30y":9.73,"prevent-ascvd-30y":5.95,"prevent-hf-30y":4.33},"45":{"prevent-total-cvd-10y":1.41,"prevent-ascvd-10y":0.91,"prevent-hf-10y":0.55,"prevent-total-cvd-30y":10.44,"prevent-ascvd-30y":6.35,"prevent-hf-30y":4.71},"46":{"prevent-total-cvd-10y":1.54,"prevent-ascvd-10y":0.99,"prevent-hf-10y":0.6,"prevent-total-cvd-30y":11.18,"prevent-ascvd-30y":6.76,"prevent-hf-30y":5.11},"47":{"prevent-total-cvd-10y":1.67,"prevent-ascvd-10y":1.07,"prevent-hf-10y":0.67,"prevent-total-cvd-30y":11.94,"prevent-ascvd-30y":7.19,"prevent-hf-30y":5.53},"48":{"prevent-total-cvd-10y":1.83,"prevent-ascvd-10y":1.16,"prevent-hf-10y":0.74,"prevent-total-cvd-30y":12.72,"prevent-ascvd-30y":7.62,"prevent-hf-30y":5.98},"49":{"prevent-total-cvd-10y":1.99,"prevent-ascvd-10y":1.25,"prevent-hf-10y":0.81,"prevent-total-cvd-30y":13.53,"prevent-ascvd-30y":8.06,"prevent-hf-30y":6.44},"50":{"prevent-total-cvd-10y":2.17,"prevent-ascvd-10y":1.36,"prevent-hf-10y":0.9,"prevent-total-cvd-30y":14.35,"prevent-ascvd-30y":8.52,"prevent-hf-30y":6.93},"51":{"prevent-total-cvd-10y":2.37,"prevent-ascvd-10y":1.47,"prevent-hf-10y":0.99,"prevent-total-cvd-30y":15.19,"prevent-ascvd-30y":8.98,"prevent-hf-30y":7.44},"52":{"prevent-total-cvd-10y":2.58,"prevent-ascvd-10y":1.59,"prevent-hf-10y":1.09,"prevent-total-cvd-30y":16.05,"prevent-ascvd-30y":9.45,"prevent-hf-30y":7.96},"53":{"prevent-total-cvd-10y":2.81,"prevent-ascvd-10y":1.72,"prevent-hf-10y":1.2,"prevent-total-cvd-30y":16.91,"prevent-ascvd-30y":9.92,"prevent-hf-30y":8.5},"54":{"prevent-total-cvd-10y":3.06,"prevent-ascvd-10y":1.86,"prevent-hf-10y":1.33,"prevent-total-cvd-30y":17.78,"prevent-ascvd-30y":10.4,"prevent-hf-30y":9.05},"55":{"prevent-total-cvd-10y":3.34,"prevent-ascvd-10y":2.01,"prevent-hf-10y":1.47,"prevent-total-cvd-30y":18.66,"prevent-ascvd-30y":10.87,"prevent-hf-30y":9.63},"56":{"prevent-total-cvd-10y":3.63,"prevent-ascvd-10y":2.18,"prevent-hf-10y":1.62,"prevent-total-cvd-30y":19.54,"prevent-ascvd-30y":11.35,"prevent-hf-30y":10.21},"57":{"prevent-total-cvd-10y":3.95,"prevent-ascvd-10y":2.36,"prevent-hf-10y":1.78,"prevent-total-cvd-30y":20.42,"prevent-ascvd-30y":11.83,"prevent-hf-30y":10.8},"58":{"prevent-total-cvd-10y":4.3,"prevent-ascvd-10y":2.55,"prevent-hf-10y":1.97,"prevent-total-cvd-30y":21.29,"prevent-ascvd-30y":12.3,"prevent-hf-30y":11.41},"59":{"prevent-total-cvd-10y":4.68,"prevent-ascvd-10y":2.76,"prevent-hf-10y":2.17,"prevent-total-cvd-30y":22.16,"prevent-ascvd-30y":12.77,"prevent-hf-30y":12.02},"60":{"prevent-total-cvd-10y":5.09,"prevent-ascvd-10y":2.98,"prevent-hf-10y":2.39,"prevent-total-cvd-30y":23.02,"prevent-ascvd-30y":13.23,"prevent-hf-30y":12.63},"61":{"prevent-total-cvd-10y":5.54,"prevent-ascvd-10y":3.22,"prevent-hf-10y":2.63,"prevent-total-cvd-30y":23.86,"prevent-ascvd-30y":13.69,"prevent-hf-30y":13.25},"62":{"prevent-total-cvd-10y":6.02,"prevent-ascvd-10y":3.49,"prevent-hf-10y":2.9,"prevent-total-cvd-30y":24.69,"prevent-ascvd-30y":14.13,"prevent-hf-30y":13.86},"63":{"prevent-total-cvd-10y":6.53,"prevent-ascvd-10y":3.77,"prevent-hf-10y":3.19,"prevent-total-cvd-30y":25.5,"prevent-ascvd-30y":14.57,"prevent-hf-30y":14.48},"64":{"prevent-total-cvd-10y":7.1,"prevent-ascvd-10y":4.07,"prevent-hf-10y":3.51,"prevent-total-cvd-30y":26.29,"prevent-ascvd-30y":14.99,"prevent-hf-30y":15.09},"65":{"prevent-total-cvd-10y":7.7,"prevent-ascvd-10y":4.4,"prevent-hf-10y":3.86,"prevent-total-cvd-30y":27.06,"prevent-ascvd-30y":15.39,"prevent-hf-30y":15.7},"66":{"prevent-total-cvd-10y":8.35,"prevent-ascvd-10y":4.75,"prevent-hf-10y":4.25,"prevent-total-cvd-30y":27.8,"prevent-ascvd-30y":15.78,"prevent-hf-30y":16.29},"67":{"prevent-total-cvd-10y":9.05,"prevent-ascvd-10y":5.12,"prevent-hf-10y":4.67,"prevent-total-cvd-30y":28.52,"prevent-ascvd-30y":16.15,"prevent-hf-30y":16.87},"68":{"prevent-total-cvd-10y":9.8,"prevent-ascvd-10y":5.53,"prevent-hf-10y":5.14,"prevent-total-cvd-30y":29.2,"prevent-ascvd-30y":16.51,"prevent-hf-30y":17.45},"69":{"prevent-total-cvd-10y":10.61,"prevent-ascvd-10y":5.97,"prevent-hf-10y":5.64,"prevent-total-cvd-30y":29.85,"prevent-ascvd-30y":16.84,"prevent-hf-30y":18.0},"70":{"prevent-total-cvd-10y":11.48,"prevent-ascvd-10y":6.43,"prevent-hf-10y":6.2,"prevent-total-cvd-30y":30.47,"prevent-ascvd-30y":17.15,"prevent-hf-30y":18.54},"71":{"prevent-total-cvd-10y":12.41,"prevent-ascvd-10y":6.94,"prevent-hf-10y":6.8,"prevent-total-cvd-30y":31.05,"prevent-ascvd-30y":17.44,"prevent-hf-30y":19.05},"72":{"prevent-total-cvd-10y":13.4,"prevent-ascvd-10y":7.47,"prevent-hf-10y":7.46,"prevent-total-cvd-30y":31.6,"prevent-ascvd-30y":17.71,"prevent-hf-30y":19.55},"73":{"prevent-total-cvd-10y":14.46,"prevent-ascvd-10y":8.05,"prevent-hf-10y":8.17,"prevent-total-cvd-30y":32.11,"prevent-ascvd-30y":17.95,"prevent-hf-30y":20.02},"74":{"prevent-total-cvd-10y":15.58,"prevent-ascvd-10y":8.66,"prevent-hf-10y":8.95,"prevent-total-cvd-30y":32.58,"prevent-ascvd-30y":18.17,"prevent-hf-30y":20.46},"75":{"prevent-total-cvd-10y":16.78,"prevent-ascvd-10y":9.32,"prevent-hf-10y":9.8,"prevent-total-cvd-30y":33.01,"prevent-ascvd-30y":18.36,"prevent-hf-30y":20.88},"76":{"prevent-total-cvd-10y":18.05,"prevent-ascvd-10y":10.03,"prevent-hf-10y":10.71,"prevent-total-cvd-30y":33.4,"prevent-ascvd-30y":18.52,"prevent-hf-30y":21.27},"77":{"prevent-total-cvd-10y":19.39,"prevent-ascvd-10y":10.78,"prevent-hf-10y":11.7,"prevent-total-cvd-30y":33.75,"prevent-ascvd-30y":18.66,"prevent-hf-30y":21.63},"78":{"prevent-total-cvd-10y":20.81,"prevent-ascvd-10y":11.57,"prevent-hf-10y":12.77,"prevent-total-cvd-30y":34.05,"prevent-ascvd-30y":18.77,"prevent-hf-30y":21.95},"79":{"prevent-total-cvd-10y":22.3,"prevent-ascvd-10y":12.42,"prevent-hf-10y":13.91,"prevent-total-cvd-30y":34.31,"prevent-ascvd-30y":18.85,"prevent-hf-30y":22.25}},"female":{"30":{"prevent-total-cvd-10y":0.21,"prevent-ascvd-10y":0.15,"prevent-hf-10y":0.09,"prevent-total-cvd-30y":1.58,"prevent-ascvd-30y":1.02,"prevent-hf-30y":0.78},"31":{"prevent-total-cvd-10y":0.23,"prevent-ascvd-10y":0.16,"prevent-hf-10y":0.1,"prevent-total-cvd-30y":1.77,"prevent-ascvd-30y":1.14,"prevent-hf-30y":0.88},"32":{"prevent-total-cvd-10y":0.25,"prevent-ascvd-10y":0.18,"prevent-hf-10y":0.11,"prevent-total-cvd-30y":1.98,"prevent-ascvd-30y":1.26,"prevent-hf-30y":0.98},"33":{"prevent-total-cvd-10y":0.28,"prevent-ascvd-10y":0.19,"prevent-hf-10y":0.12,"prevent-total-cvd-30y":2.21,"prevent-ascvd-30y":1.39,"prevent-hf-30y":1.1},"34":{"prevent-total-cvd-10y":0.31,"prevent-ascvd-10y":0.21,"prevent-hf-10y":0.13,"prevent-total-cvd-30y":2.46,"prevent-ascvd-30y":1.53,"prevent-hf-30y":1.23},"35":{"prevent-total-cvd-10y":0.34,"prevent-ascvd-10y":0.23,"prevent-hf-10y":0.14,"prevent-total-cvd-30y":2.74,"prevent-ascvd-30y":1.69,"prevent-hf-30y":1.37},"36":{"prevent-total-cvd-10y":0.37,"prevent-ascvd-10y":0.25,"prevent-hf-10y":0.16,"prevent-total-cvd-30y":3.04,"prevent-ascvd-30y":1.86,"prevent-hf-30y":1.52},"37":{"prevent-total-cvd-10y":0.41,"prevent-ascvd-10y":0.27,"prevent-hf-10y":0.18,"prevent-total-cvd-30y":3.36,"prevent-ascvd-30y":2.04,"prevent-hf-30y":1.69},"38":{"prevent-total-cvd-10y":0.45,"prevent-ascvd-10y":0.3,"prevent-hf-10y":0.19,"prevent-total-cvd-30y":3.71,"prevent-ascvd-30y":2.23,"prevent-hf-30y":1.87},"39":{"prevent-total-cvd-10y":0.5,"prevent-ascvd-10y":0.32,"prevent-hf-10y":0.21,"prevent-total-cvd-30y":4.09,"prevent-ascvd-30y":2.44,"prevent-hf-30y":2.07},"40":{"prevent-total-cvd-10y":0.54,"prevent-ascvd-10y":0.35,"prevent-hf-10y":0.24,"prevent-total-cvd-30y":4.5,"prevent-ascvd-30y":2.66,"prevent-hf-30y":2.28},"41":{"prevent-total-cvd-10y":0.6,"prevent-ascvd-10y":0.38,"prevent-hf-10y":0.26,"prevent-total-cvd-30y":4.94,"prevent-ascvd-30y":2.89,"prevent-hf-30y":2.51},"42":{"prevent-total-cvd-10y":0.66,"prevent-ascvd-10y":0.42,"prevent-hf-10y":0.29,"prevent-total-cvd-30y":5.42,"prevent-ascvd-30y":3.15,"prevent-hf-30y":2.76},"43":{"prevent-total-cvd-10y":0.72,"prevent-ascvd-10y":0.46,"prevent-hf-10y":0.31,"prevent-total-cvd-30y":5.92,"prevent-ascvd-30y":3.41,"prevent-hf-30y":3.03},"44":{"prevent-total-cvd-10y":0.8,"prevent-ascvd-10y":0.5,"prevent-hf-10y":0.35,"prevent-total-cvd-30y":6.45,"prevent-ascvd-30y":3.69,"prevent-hf-30y":3.31},"45":{"prevent-total-cvd-10y":0.87,"prevent-ascvd-10y":0.54,"prevent-hf-10y":0.38,"prevent-total-cvd-30y":7.02,"prevent-ascvd-30y":3.99,"prevent-hf-30y":3.61},"46":{"prevent-total-cvd-10y":0.96,"prevent-ascvd-10y":0.59,"prevent-hf-10y":0.42,"prevent-total-cvd-30y":7.62,"prevent-ascvd-30y":4.3,"prevent-hf-30y":3.93},"47":{"prevent-total-cvd-10y":1.06,"prevent-ascvd-10y":0.65,"prevent-hf-10y":0.46,"prevent-total-cvd-30y":8.25,"prevent-ascvd-30y":4.62,"prevent-hf-30y":4.27},"48":{"prevent-total-cvd-10y":1.16,"prevent-ascvd-10y":0.7,"prevent-hf-10y":0.51,"prevent-total-cvd-30y":8.92,"prevent-ascvd-30y":4.97,"prevent-hf-30y":4.63},"49":{"prevent-total-cvd-10y":1.28,"prevent-ascvd-10y":0.77,"prevent-hf-10y":0.56,"prevent-total-cvd-30y":9.62,"prevent-ascvd-30y":5.32,"prevent-hf-30y":5.01},"50":{"prevent-total-cvd-10y":1.4,"prevent-ascvd-10y":0.84,"prevent-hf-10y":0.62,"prevent-total-cvd-30y":10.34,"prevent-ascvd-30y":5.69,"prevent-hf-30y":5.41},"51":{"prevent-total-cvd-10y":1.54,"prevent-ascvd-10y":0.91,"prevent-hf-10y":0.68,"prevent-total-cvd-30y":11.1,"prevent-ascvd-30y":6.08,"prevent-hf-30y":5.83},"52":{"prevent-total-cvd-10y":1.69,"prevent-ascvd-10y":1.0,"prevent-hf-10y":0.75,"prevent-total-cvd-30y":11.89,"prevent-ascvd-30y":6.48,"prevent-hf-30y":6.27},"53":{"prevent-total-cvd-10y":1.86,"prevent-ascvd-10y":1.08,"prevent-hf-10y":0.83,"prevent-total-cvd-30y":12.7,"prevent-ascvd-30y":6.89,"prevent-hf-30y":6.72},"54":{"prevent-total-cvd-10y":2.04,"prevent-ascvd-10y":1.18,"prevent-hf-10y":0.91,"prevent-total-cvd-30y":13.54,"prevent-ascvd-30y":7.31,"prevent-hf-30y":7.19},"55":{"prevent-total-cvd-10y":2.24,"prevent-ascvd-10y":1.29,"prevent-hf-10y":1.0,"prevent-total-cvd-30y":14.41,"prevent-ascvd-30y":7.74,"prevent-hf-30y":7.68},"56":{"prevent-total-cvd-10y":2.46,"prevent-ascvd-10y":1.4,"prevent-hf-10y":1.1,"prevent-total-cvd-30y":15.29,"prevent-ascvd-30y":8.19,"prevent-hf-30y":8.18},"57":{"prevent-total-cvd-10y":2.7,"prevent-ascvd-10y":1.53,"prevent-hf-10y":1.21,"prevent-total-cvd-30y":16.19,"prevent-ascvd-30y":8.64,"prevent-hf-30y":8.7},"58":{"prevent-total-cvd-10y":2.96,"prevent-ascvd-10y":1.67,"prevent-hf-10y":1.33,"prevent-total-cvd-30y":17.11,"prevent-ascvd-30y":9.1,"prevent-hf-30y":9.23},"59":{"prevent-total-cvd-10y":3.25,"prevent-ascvd-10y":1.82,"prevent-hf-10y":1.47,"prevent-total-cvd-30y":18.05,"prevent-ascvd-30y":9.57,"prevent-hf-30y":9.77},"60":{"prevent-total-cvd-10y":3.56,"prevent-ascvd-10y":1.98,"prevent-hf-10y":1.62,"prevent-total-cvd-30y":18.99,"prevent-ascvd-30y":10.04,"prevent-hf-30y":10.32},"61":{"prevent-total-cvd-10y":3.9,"prevent-ascvd-10y":2.15,"prevent-hf-10y":1.78,"prevent-total-cvd-30y":19.94,"prevent-ascvd-30y":10.51,"prevent-hf-30y":10.88},"62":{"prevent-total-cvd-10y":4.28,"prevent-ascvd-10y":2.34,"prevent-hf-10y":1.96,"prevent-total-cvd-30y":20.9,"prevent-ascvd-30y":10.99,"prevent-hf-30y":11.44},"63":{"prevent-total-cvd-10y":4.68,"prevent-ascvd-10y":2.55,"prevent-hf-10y":2.15,"prevent-total-cvd-30y":21.85,"prevent-ascvd-30y":11.47,"prevent-hf-30y":12.01},"64":{"prevent-total-cvd-10y":5.13,"prevent-ascvd-10y":2.78,"prevent-hf-10y":2.36,"prevent-total-cvd-30y":22.81,"prevent-ascvd-30y":11.95,"prevent-hf-30y":12.59},"65":{"prevent-total-cvd-10y":5.61,"prevent-ascvd-10y":3.02,"prevent-hf-10y":2.6,"prevent-total-cvd-30y":23.76,"prevent-ascvd-30y":12.43,"prevent-hf-30y":13.16},"66":{"prevent-total-cvd-10y":6.14,"prevent-ascvd-10y":3.29,"prevent-hf-10y":2.86,"prevent-total-cvd-30y":24.7,"prevent-ascvd-30y":12.9,"prevent-hf-30y":13.73},"67":{"prevent-total-cvd-10y":6.71,"prevent-ascvd-10y":3.58,"prevent-hf-10y":3.14,"prevent-total-cvd-30y":25.64,"prevent-ascvd-30y":13.36,"prevent-hf-30y":14.3},"68":{"prevent-total-cvd-10y":7.34,"prevent-ascvd-10y":3.89,"prevent-hf-10y":3.45,"prevent-total-cvd-30y":26.56,"prevent-ascvd-30y":13.82,"prevent-hf-30y":14.87},"69":{"prevent-total-cvd-10y":8.01,"prevent-ascvd-10y":4.23,"prevent-hf-10y":3.79,"prevent-total-cvd-30y":27.46,"prevent-ascvd-30y":14.27,"prevent-hf-30y":15.42},"70":{"prevent-total-cvd-10y":8.74,"prevent-ascvd-10y":4.6,"prevent-hf-10y":4.16,"prevent-total-cvd-30y":28.34,"prevent-ascvd-30y":14.71,"prevent-hf-30y":15.97},"71":{"prevent-total-cvd-10y":9.53,"prevent-ascvd-10y":4.99,"prevent-hf-10y":4.56,"prevent-total-cvd-30y":29.21,"prevent-ascvd-30y":15.14,"prevent-hf-30y":16.5},"72":{"prevent-total-cvd-10y":10.39,"prevent-ascvd-10y":5.42,"prevent-hf-10y":5.0,"prevent-total-cvd-30y":30.05,"prevent-ascvd-30y":15.56,"prevent-hf-30y":17.03},"73":{"prevent-total-cvd-10y":11.31,"prevent-ascvd-10y":5.89,"prevent-hf-10y":5.48,"prevent-total-cvd-30y":30.86,"prevent-ascvd-30y":15.96,"prevent-hf-30y":17.53},"74":{"prevent-total-cvd-10y":12.3,"prevent-ascvd-10y":6.39,"prevent-hf-10y":6.01,"prevent-total-cvd-30y":31.64,"prevent-ascvd-30y":16.34,"prevent-hf-30y":18.02},"75":{"prevent-total-cvd-10y":13.37,"prevent-ascvd-10y":6.93,"prevent-hf-10y":6.58,"prevent-total-cvd-30y":32.4,"prevent-ascvd-30y":16.71,"prevent-hf-30y":18.49},"76":{"prevent-total-cvd-10y":14.52,"prevent-ascvd-10y":7.51,"prevent-hf-10y":7.21,"prevent-total-cvd-30y":33.12,"prevent-ascvd-30y":17.06,"prevent-hf-30y":18.94},"77":{"prevent-total-cvd-10y":15.74,"prevent-ascvd-10y":8.14,"prevent-hf-10y":7.88,"prevent-total-cvd-30y":33.81,"prevent-ascvd-30y":17.39,"prevent-hf-30y":19.37},"78":{"prevent-total-cvd-10y":17.05,"prevent-ascvd-10y":8.82,"prevent-hf-10y":8.62,"prevent-total-cvd-30y":34.47,"prevent-ascvd-30y":17.69,"prevent-hf-30y":19.77},"79":{"prevent-total-cvd-10y":18.44,"prevent-ascvd-10y":9.54,"prevent-hf-10y":9.41,"prevent-total-cvd-30y":35.08,"prevent-ascvd-30y":17.98,"prevent-hf-30y":20.15}}};
const QDIABETES_PEER = {"male":{"25":{"a":0.11,"c":0.15},"26":{"a":0.13,"c":0.17},"27":{"a":0.16,"c":0.2},"28":{"a":0.18,"c":0.23},"29":{"a":0.21,"c":0.26},"30":{"a":0.24,"c":0.29},"31":{"a":0.28,"c":0.33},"32":{"a":0.31,"c":0.36},"33":{"a":0.36,"c":0.41},"34":{"a":0.4,"c":0.45},"35":{"a":0.45,"c":0.5},"36":{"a":0.5,"c":0.55},"37":{"a":0.56,"c":0.6},"38":{"a":0.62,"c":0.65},"39":{"a":0.68,"c":0.71},"40":{"a":0.75,"c":0.77},"41":{"a":0.82,"c":0.83},"42":{"a":0.89,"c":0.89},"43":{"a":0.97,"c":0.95},"44":{"a":1.05,"c":1.02},"45":{"a":1.14,"c":1.09},"46":{"a":1.23,"c":1.15},"47":{"a":1.32,"c":1.22},"48":{"a":1.41,"c":1.29},"49":{"a":1.51,"c":1.35},"50":{"a":1.6,"c":1.42},"51":{"a":1.7,"c":1.49},"52":{"a":1.8,"c":1.55},"53":{"a":1.9,"c":1.61},"54":{"a":2.0,"c":1.68},"55":{"a":2.1,"c":1.73},"56":{"a":2.2,"c":1.79},"57":{"a":2.3,"c":1.84},"58":{"a":2.4,"c":1.89},"59":{"a":2.49,"c":1.94},"60":{"a":2.58,"c":1.98},"61":{"a":2.67,"c":2.01},"62":{"a":2.75,"c":2.04},"63":{"a":2.84,"c":2.07},"64":{"a":2.91,"c":2.09},"65":{"a":2.98,"c":2.11},"66":{"a":3.05,"c":2.12},"67":{"a":3.11,"c":2.13},"68":{"a":3.16,"c":2.13},"69":{"a":3.21,"c":2.12},"70":{"a":3.25,"c":2.11},"71":{"a":3.28,"c":2.1},"72":{"a":3.31,"c":2.08},"73":{"a":3.32,"c":2.05},"74":{"a":3.33,"c":2.02},"75":{"a":3.34,"c":1.99},"76":{"a":3.33,"c":1.95},"77":{"a":3.32,"c":1.9},"78":{"a":3.3,"c":1.85},"79":{"a":3.27,"c":1.8},"80":{"a":3.24,"c":1.75},"81":{"a":3.19,"c":1.69},"82":{"a":3.15,"c":1.63},"83":{"a":3.09,"c":1.57},"84":{"a":3.03,"c":1.51}},"female":{"25":{"a":0.1,"c":0.16},"26":{"a":0.12,"c":0.18},"27":{"a":0.13,"c":0.2},"28":{"a":0.15,"c":0.22},"29":{"a":0.17,"c":0.24},"30":{"a":0.19,"c":0.26},"31":{"a":0.21,"c":0.28},"32":{"a":0.23,"c":0.31},"33":{"a":0.26,"c":0.34},"34":{"a":0.29,"c":0.36},"35":{"a":0.32,"c":0.39},"36":{"a":0.35,"c":0.42},"37":{"a":0.39,"c":0.46},"38":{"a":0.43,"c":0.49},"39":{"a":0.47,"c":0.52},"40":{"a":0.51,"c":0.56},"41":{"a":0.56,"c":0.6},"42":{"a":0.61,"c":0.64},"43":{"a":0.66,"c":0.67},"44":{"a":0.71,"c":0.71},"45":{"a":0.77,"c":0.75},"46":{"a":0.83,"c":0.79},"47":{"a":0.89,"c":0.84},"48":{"a":0.96,"c":0.88},"49":{"a":1.03,"c":0.92},"50":{"a":1.1,"c":0.96},"51":{"a":1.17,"c":1.0},"52":{"a":1.24,"c":1.04},"53":{"a":1.32,"c":1.08},"54":{"a":1.39,"c":1.11},"55":{"a":1.47,"c":1.15},"56":{"a":1.55,"c":1.18},"57":{"a":1.63,"c":1.21},"58":{"a":1.71,"c":1.25},"59":{"a":1.79,"c":1.27},"60":{"a":1.87,"c":1.3},"61":{"a":1.95,"c":1.32},"62":{"a":2.03,"c":1.34},"63":{"a":2.1,"c":1.36},"64":{"a":2.18,"c":1.37},"65":{"a":2.25,"c":1.38},"66":{"a":2.32,"c":1.39},"67":{"a":2.38,"c":1.4},"68":{"a":2.44,"c":1.4},"69":{"a":2.5,"c":1.39},"70":{"a":2.55,"c":1.39},"71":{"a":2.6,"c":1.38},"72":{"a":2.64,"c":1.36},"73":{"a":2.68,"c":1.35},"74":{"a":2.71,"c":1.33},"75":{"a":2.73,"c":1.3},"76":{"a":2.75,"c":1.28},"77":{"a":2.76,"c":1.25},"78":{"a":2.76,"c":1.21},"79":{"a":2.76,"c":1.18},"80":{"a":2.75,"c":1.14},"81":{"a":2.73,"c":1.11},"82":{"a":2.71,"c":1.07},"83":{"a":2.68,"c":1.02},"84":{"a":2.64,"c":0.98}}};

function normalizedSex(sex) {
  const s = String(sex ?? '').trim().toLowerCase();
  if (s.startsWith('m')) return 'male';
  if (s.startsWith('f') || s.startsWith('w')) return 'female';
  return null;
}

function peerContextLabel(patient) {
  const sex = normalizedSex(patient?.sex);
  const age = Number.isFinite(Number(patient?.age)) ? Math.round(Number(patient.age)) : null;
  if (!sex || !age) return '';
  return `vs. healthy ${age}-year-old ${sex === 'male' ? 'man' : 'woman'}`;
}

function shortPeerTag(patient) {
  const sex = normalizedSex(patient?.sex);
  const age = Number.isFinite(Number(patient?.age)) ? Math.round(Number(patient.age)) : null;
  if (!sex || !age) return 'healthy peer';
  return `healthy ${age}${sex === 'male' ? 'M' : 'F'}`;
}

function formatRiskMultiple(ratio) {
  if (!Number.isFinite(ratio) || ratio <= 0) return null;
  if (ratio >= 10) return `${Math.round(ratio)}x`;
  return `${ratio.toFixed(1).replace(/\.0$/, '')}x`;
}

function peerRiskBaseline(read, patient) {
  const sex = normalizedSex(patient?.sex);
  const age = Number.isFinite(Number(patient?.age)) ? Math.round(Number(patient.age)) : null;
  if (!sex || !age || !read?.id) return null;
  if (read.id.startsWith('prevent-')) {
    const clamped = Math.min(79, Math.max(30, age));
    const peerPct = PREVENT_PEER[sex]?.[clamped]?.[read.id];
    if (!Number.isFinite(peerPct) || peerPct <= 0) return null;
    return { peerPct, peerText: `${peerPct.toFixed(1)}%`, shortLabel: shortPeerTag({ age: clamped, sex }) };
  }
  if (read.id === 'qdiabetes-10y') {
    const clamped = Math.min(84, Math.max(25, age));
    const usesHba1c = (read.executionInputs ?? []).some((i) => i.key === 'hba1c');
    const peerPct = QDIABETES_PEER[sex]?.[clamped]?.[usesHba1c ? 'c' : 'a'];
    if (!Number.isFinite(peerPct) || peerPct <= 0) return null;
    return { peerPct, peerText: `${peerPct.toFixed(1)}%`, shortLabel: shortPeerTag({ age: clamped, sex }) };
  }
  return null;
}


const body = (words) => `<span class="ap-risk-body">${sayTail(clinicalWords(words))}</span>`;
const line = (words) => `<span class="ap-line">${sayTail(clinicalWords(words))}</span>`;
const measured = (words) => `<span class="amd-value ap-value">${words}</span>`;

function modelLinkHTML(read, risk) {
  if (!read?.link) return read?.model ? say(read.model) : '';
  return navLink(
    `data-ap-model="${esc(read.link.domain ?? '')}" data-ap-from="${esc(risk.id)}" aria-label="${esc(`Open ${read.model ?? risk.outcome} in Risk Modeling`)}"`,
    say(read.model ?? 'Risk Modeling')
  );
}

function carrierHeadline(text) {
  return String(text ?? '')
    .replace(/\b(\d+(?:\.\d+)?)\s+times\s+a\s+non-carrier['’]s\s+odds/i, '$1x non-carrier odds')
    .replace(/\b(\d+(?:\.\d+)?)\s+times\b/i, '$1x');
}

function relativeStandingHTML(risk, patient) {
  const primary = risk.reads.find((r) => r.applies && /10\s*years/i.test(r.horizon ?? ''))
    ?? risk.reads.find((r) => r.applies)
    ?? risk.reads[0];
  const ref = risk.references?.[0] ?? null;

  // Rule 1: Monogenic / carrier reference governs when present alongside a limited or non-longitudinal read.
  if (ref) {
    const headline = carrierHeadline(ref.text);
    const link = primary ? modelLinkHTML(primary, risk) : '';
    const subParts = [ref.outcome, ref.source, link].filter(Boolean);
    return {
      html: `<span class="plan-name ap-risk-headline">${say(headline)}</span><span class="ap-line text-secondary">${subParts.join(' · ')}</span>`,
      bypassedRead: primary?.applies ? primary : null
    };
  }

  if (!primary || !primary.applies) {
    const link = primary ? modelLinkHTML(primary, risk) : '';
    const sub = [link, primary?.source ? say(primary.source) : ''].filter(Boolean).join(' · ');
    return {
      html: `<span class="ap-missing">Not quantified</span>${sub ? `<span class="ap-line text-secondary">${sub}</span>` : ''}`,
      bypassedRead: null
    };
  }

  const link = modelLinkHTML(primary, risk);

  // Rule 2: Age-and-sex population equations (PREVENT, QDiabetes-2018).
  const peer = peerRiskBaseline(primary, patient);
  if (peer && Number.isFinite(primary.number)) {
    const mult = formatRiskMultiple(primary.number / peer.peerPct);
    const horizonWords = primary.horizon ? ` in ${say(primary.horizon)}` : '';
    return {
      html: `<span class="plan-name ap-risk-headline">${measured(esc(mult))} ${esc(peer.shortLabel)}</span><span class="ap-line text-secondary">${measured(say(primary.value))} vs. ${measured(esc(peer.peerText))}${horizonWords}${link ? ` · ${link}` : ''}</span>`,
      bypassedRead: null
    };
  }

  // Rule 3: Clinical threshold-anchored models (KFRE, PLCOm2012, PBCG).
  if (primary.id === 'kfre-kidney-failure-5y') {
    const above = Number.isFinite(primary.number) && primary.number >= 3;
    const tag = above ? ' (above 3-5% referral threshold)' : '';
    return {
      html: `<span class="plan-name ap-risk-headline">${measured(say(primary.value))} in 5 years${esc(tag)}</span><span class="ap-line text-secondary">${link} · Healthy peer without CKD is &lt; 0.1%</span>`,
      bypassedRead: null
    };
  }
  if (primary.id === 'plcom2012-lung-6y' && Number.isFinite(primary.number)) {
    const mult = formatRiskMultiple(primary.number / 1.5);
    return {
      html: `<span class="plan-name ap-risk-headline">${measured(esc(mult))} screening threshold</span><span class="ap-line text-secondary">${measured(say(primary.value))} vs. 1.5% CT threshold in 6 years · ${link}</span>`,
      bypassedRead: null
    };
  }

  const horizonWords = primary.horizon ? ` in ${say(primary.horizon)}` : '';
  return {
    html: `<span class="plan-name ap-risk-headline">${measured(say(primary.value))}${horizonWords}</span>${link ? `<span class="ap-line text-secondary">${link}</span>` : ''}`,
    bypassedRead: null
  };
}

function conciseCaveats(risk, bypassedRead, therapies, family) {
  const raw = [
    ...risk.limitations.filter((w) => !/^Approximate 30-year equations\.?$/i.test(w.trim())),
    ...risk.reads.map((r) => r.estimateLimit).filter(Boolean),
    ...therapies
  ].map((w) => familyLimit(w, family));

  if (bypassedRead) {
    const horizon = bypassedRead.horizon ? `${bypassedRead.horizon.replace(' years', '-year')} ` : '';
    const exposure = therapies[0] ? ` (${therapies[0].replace(/\.$/, '').toLowerCase()})` : '';
    if (/LDLR/i.test(bypassedRead.estimateLimit ?? '')) {
      return `${horizon}${bypassedRead.model} (${bypassedRead.value}) omitted as headline: misses lifelong LDLR exposure${exposure ? ` and ${therapies[0].replace(/^Cholesterol measured on /i, '').replace(/\.$/, '')}` : ''}.`;
    }
    if (bypassedRead.id === 'pbcg-high-grade') {
      return `Standard biopsy model (${bypassedRead.value} PBCG) omits BRCA2 and exam.`;
    }
    return `${horizon}${bypassedRead.model} (${bypassedRead.value}) omitted as headline.`;
  }

  const filtered = [...new Set(raw.filter(Boolean))];
  return filtered.join(' ');
}

globalThis.document?.addEventListener?.('change', ({ target }) => {
  if (!target.checked || !target.matches?.('.ap-risks button[data-ap-inputs][data-plan-open]')) return;
  const previous = target.closest('.ap-risks').querySelector('button[data-ap-inputs][aria-expanded="true"]');
  if (previous && previous !== target) {
    previous.checked = false;
    previous.dispatchEvent(new Event('change'));
  }
}, true);

function inputLedger(risks) {
  const values = new Map();
  for (const read of risks.flatMap((r) => r.reads)) for (const input of read.executionInputs ?? []) {
    const key = JSON.stringify([input.key, input.value]);
    if (!values.has(key)) values.set(key, { ...input, models: new Set() });
    values.get(key).models.add(read.model);
  }
  return [...values.values()].map((i) => line(`${i.key.replaceAll('_', ' ')}: ${i.value} (${[...i.models].join(', ')})`)).join('');
}

function riskRowHTML(risk, { narrow, sharedInputs, driverWords, family, patient, hasSlot, hasInputs, opened }) {
  const slot = hasInputs
    ? `<button type="button" class="ap-disclose" data-ap-inputs data-plan-open="${esc(risk.id)}" aria-controls="ap-risk-inputs" aria-expanded="${opened}" aria-label="${esc(`Model inputs: ${risk.outcome}`)}">${chevron}</button>`
    : hasSlot ? '<span class="ap-empty-slot" aria-hidden="true"></span>' : '';
  const endpoint = risk.reads.some((read) => read.id === 'pbcg-high-grade') ? '<span class="ap-line ui-small ap-risk-note">Diagnostic endpoint, not long-term risk</span>' : '';
  const name = `<div class="ap-row-name">${slot}<div><span class="plan-name">${sayTail(risk.outcome)}</span>${endpoint}</div></div>`;
  const inputKey = risk.inputs.join('; ');
  const inputNote = inputKey && !sharedInputs.has(inputKey) ? `<span class="ap-risk-input">${sayTail(`PREVENT inputs: ${inputKey}.`)}</span>` : '';
  if (inputKey) sharedInputs.add(inputKey);
  const driversText = driverWords.join(', ');
  const drivers = (driversText ? body(driversText).replace(/lipoprotein\(a\)/gi, '<span class="ap-nowrap">$&</span>') : '') + inputNote;
  const therapies = [...new Set(risk.reads.map((r) => r.inputTherapy).filter(Boolean))].filter((text) => !sharedInputs.has(text));
  therapies.forEach((text) => sharedInputs.add(text));

  const { html: standing, bypassedRead } = relativeStandingHTML(risk, patient);
  const caveatWords = conciseCaveats(risk, bypassedRead, therapies, family);
  const caveatHTML = caveatWords ? `<span class="ap-line text-secondary">${sayTail(clinicalWords(caveatWords))}</span>` : '';
  const driversAndCaveat = `${drivers}${caveatHTML}`;

  const cells = narrow
    ? `<td>${name}<div class="ap-under">${driversAndCaveat}</div></td><td>${standing}</td>`
    : `<td>${name}</td><td>${standing}</td><td>${driversAndCaveat}</td>`;
  return `<tr class="ap-row${opened ? ' is-open' : ''}" data-plan-row="${esc(risk.id)}" data-ap-risk="${esc(risk.id)}">${cells}</tr>`;
}

export function riskBandHTML(page, ctx = {}, estimatesHTML) {
  if (!page?.assessment || page.waiting) return '';
  const assessment = page.assessment;
  const risks = ctx.risks ?? assessmentRisks(assessment);
  const patient = assessment.inventory?.signal?.patient ?? null;
  // The heading names the healthy peer only when every row is compared with one.
  const headlineOf = (html) => (html.split('<span class="ap-line')[0].match(/ap-risk-headline">(.*)$/)?.[1] ?? '').replace(/<[^>]+>/g, '');
  const comparedWithPeer = risks.length > 0 && risks.every((risk) => /healthy/i.test(headlineOf(relativeStandingHTML(risk, patient).html)));
  // A plan on file's critical risks are a language model's reading, said once in the head.
  const heading = assessmentHeading('Critical risks', [comparedWithPeer ? peerContextLabel(patient) : '', page.inferred ? 'Drafted by Kara' : ''].filter(Boolean).join(' · '));
  let bodyHTML;
  if (!assessment.groups?.length && estimatesHTML) {
    const proposed = risks.some((risk) => risk.proposed) || !assessment.confirmation?.confirmed;
    bodyHTML = estimatesHTML(assessment.estimates, proposed ? ' is-proposed' : '');
  } else if (risks.length) {
    const headings = ctx.narrow ? ['Outcome & drivers', 'Relative risk'] : ['Outcome', 'Relative risk', 'Drivers & caveat'];
    const sharedInputs = new Set();
    const withInputs = risks.filter((risk) => risk.reads.some((r) => r.executionInputs?.length));
    const inputIds = new Set(withInputs.map((risk) => risk.id));
    const openId = [...(ctx.open ?? [])].reverse().find((id) => inputIds.has(id));
    const ledgerAt = openId ?? withInputs[0]?.id;
    let runKey, runName;
    const rows = risks.map((risk) => {
      const key = JSON.stringify(risk.drivers.map((p) => [p.rowId, p.name.text, p.kind === 'possible']));
      const repeat = risk.drivers.length > 0 && key === runKey;
      const driverWords = repeat ? [`Same drivers as ${runName}`] : risk.drivers.map((p) => `${p.name.text}${p.kind === 'possible' ? ' (if confirmed)' : ''}`);
      if (!repeat) { runKey = key; runName = risk.outcome; }
      const opened = risk.id === openId;
      const row = riskRowHTML(risk, {
        narrow: ctx.narrow, sharedInputs, driverWords,
        family: assessment.inventory?.signal?.family, patient,
        hasSlot: inputIds.size > 0, hasInputs: inputIds.has(risk.id), opened
      });
      return risk.id !== ledgerAt ? row : `${row}<tr class="ap-open-row" id="ap-risk-inputs"${opened ? '' : ' hidden'}><td colspan="${headings.length}"><div class="plan-open">${inputLedger(withInputs)}</div></td></tr>`;
    }).join('');
    const cols = ctx.narrow ? '' : '<colgroup><col class="ap-col-problem"><col class="ap-col-findings"><col></colgroup>';
    bodyHTML = `<div class="patient-lab-table-scroll"><table class="patient-lab-table ap-table ap-risks">${cols}<thead><tr>${headings.map((h) => `<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`;
  } else {
    bodyHTML = `<div class="ap-none"><p>No outcome estimate on record in this assessment. ${navLink('data-ap-model="" data-ap-from="risks-all"', 'Risk Modeling')}</p></div>`;
  }
  return `<section class="instrument-panel patient-data-panel patient-data-panel-table ap-band" aria-label="Critical risks" data-ap-band="risks">${heading.standalone}${bodyHTML}</section>`;
}
