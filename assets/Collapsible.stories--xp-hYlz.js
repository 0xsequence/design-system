import{j as r,r as n}from"./iframe-DSsCMBo9.js";import{C as p}from"./Card-DcqgYDLR.js";import{T as s}from"./Text-DA69dABH.js";import{C as i}from"./Collapsible-BVbmEkva.js";import"./preload-helper-PPVm8Dsz.js";import"./index-DjdeQE3n.js";import"./index-Dq6B-mni.js";import"./classnames-DhbneTZY.js";import"./styles-B8EbM403.js";import"./index-DMJrrUbT.js";import"./index-Bzd_c8gK.js";import"./index-BYaAQZkJ.js";import"./index-BzQMqrKn.js";import"./index-D9AWYfP6.js";import"./YoutubeIcon-BqLVr_Jt.js";import"./SearchIcon-ClZLGTI1.js";import"./proxy-B5RIK8-h.js";import"./index-SDIfWG4z.js";const M={title:"Components/Collapsible",component:i},m=()=>{const[e,l]=n.useState(!0);return r.jsx(i,{open:e,label:"My Heading",onOpenChange:o=>l(o),children:[1,2,3,4,5].map(o=>r.jsx(s,{variant:"normal",color:"secondary",asChild:!0,children:r.jsxs("p",{children:["Item ",o]})},o))})},a={args:{label:"My Heading",children:r.jsx(p,{children:[1,2,3,4,5].map(e=>r.jsx(s,{variant:"normal",color:"secondary",asChild:!0,children:r.jsxs("p",{children:["Item ",e]})},e))}),variant:"default"}},t={render:()=>r.jsx(m,{})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'My Heading',
    children: <Card>
        {[1, 2, 3, 4, 5].map(x => <Text variant="normal" color="secondary" key={x} asChild>
            <p>Item {x}</p>
          </Text>)}
      </Card>,
    variant: 'default'
  }
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: () => <CollapsibleStory />
}`,...t.parameters?.docs?.source}}};const _=["Default","Controlled"];export{t as Controlled,a as Default,_ as __namedExportsOrder,M as default};
