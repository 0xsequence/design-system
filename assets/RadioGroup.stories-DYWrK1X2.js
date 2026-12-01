import{j as e}from"./iframe-DSsCMBo9.js";import{a as d,b as m,c as s,d as i,e as o}from"./Field-Ynvjxbh9.js";import{R as a,a as r}from"./RadioGroup-B2Vy-Iuh.js";import"./preload-helper-PPVm8Dsz.js";import"./classnames-DhbneTZY.js";import"./Label-DBVc-faj.js";import"./index-BkzCsDPo.js";import"./index-Bzd_c8gK.js";import"./index-BYaAQZkJ.js";import"./index-DjdeQE3n.js";import"./index-Dq6B-mni.js";import"./Text-DA69dABH.js";import"./Separator-CrElnUEB.js";import"./index-DMJrrUbT.js";import"./index-CshYSulp.js";import"./index-Mw2s4iuB.js";import"./index-D9AWYfP6.js";import"./index-eIpAdUza.js";import"./index-C5lxfzOQ.js";import"./index-Fwyjz0rM.js";import"./index-_biQspWK.js";import"./index-BzQMqrKn.js";import"./styles-B8EbM403.js";const k={title:"Forms/RadioGroup",component:a},t={render:l=>e.jsxs(d,{children:[e.jsx(m,{children:"Notification Method"}),e.jsx(s,{children:"How would you like to be notified?"}),e.jsxs(a,{name:"notification-method",...l,children:[e.jsxs(i,{orientation:"horizontal",children:[e.jsx(r,{id:"email",value:"email"}),e.jsx(o,{htmlFor:"email",children:"Email"})]}),e.jsxs(i,{orientation:"horizontal",children:[e.jsx(r,{id:"sms",value:"sms"}),e.jsx(o,{htmlFor:"sms",children:"SMS"})]}),e.jsxs(i,{orientation:"horizontal",children:[e.jsx(r,{id:"phone",value:"phone"}),e.jsx(o,{htmlFor:"phone",children:"Phone"})]}),e.jsxs(i,{orientation:"horizontal","data-disabled":!0,children:[e.jsx(r,{id:"telegram",value:"telegram",disabled:!0}),e.jsx(o,{htmlFor:"telegram",children:"Telegram"})]})]})]}),args:{defaultValue:"email"}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <FieldSet>
      <FieldLegend>Notification Method</FieldLegend>
      <FieldDescription>How would you like to be notified?</FieldDescription>
      <RadioGroup name="notification-method" {...args}>
        <Field orientation="horizontal">
          <RadioGroupItem id="email" value="email" />
          <FieldLabel htmlFor="email">Email</FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <RadioGroupItem id="sms" value="sms" />
          <FieldLabel htmlFor="sms">SMS</FieldLabel>
        </Field>
        <Field orientation="horizontal">
          <RadioGroupItem id="phone" value="phone" />
          <FieldLabel htmlFor="phone">Phone</FieldLabel>
        </Field>
        <Field orientation="horizontal" data-disabled={true}>
          <RadioGroupItem id="telegram" value="telegram" disabled={true} />
          <FieldLabel htmlFor="telegram">Telegram</FieldLabel>
        </Field>
      </RadioGroup>
    </FieldSet>,
  args: {
    defaultValue: 'email'
  }
}`,...t.parameters?.docs?.source}}};const y=["Default"];export{t as Default,y as __namedExportsOrder,k as default};
