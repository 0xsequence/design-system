import{j as r,r as n}from"./iframe-x6yfma7c.js";import{C as p}from"./Card-DvzP05wA.js";import{T as s}from"./Text-DdU0nerg.js";import{C as i}from"./Collapsible-sHg2Gnxz.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BNVNKmaW.js";import"./index-D-TVRb5g.js";import"./classnames-DhbneTZY.js";import"./styles-B8EbM403.js";import"./index-D1v42a4X.js";import"./index-BVN61Sw3.js";import"./index-DB98GqUD.js";import"./index-BlKUfR1c.js";import"./index-tmd02lkb.js";import"./YoutubeIcon-COUHn8b8.js";import"./SearchIcon-CmX0rfK2.js";import"./proxy-CvikFX0k.js";import"./index-Cx6QnlOz.js";const M={title:"Components/Collapsible",component:i},m=()=>{const[e,l]=n.useState(!0);return r.jsx(i,{open:e,label:"My Heading",onOpenChange:o=>l(o),children:[1,2,3,4,5].map(o=>r.jsx(s,{variant:"normal",color:"secondary",asChild:!0,children:r.jsxs("p",{children:["Item ",o]})},o))})},a={args:{label:"My Heading",children:r.jsx(p,{children:[1,2,3,4,5].map(e=>r.jsx(s,{variant:"normal",color:"secondary",asChild:!0,children:r.jsxs("p",{children:["Item ",e]})},e))}),variant:"default"}},t={render:()=>r.jsx(m,{})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
