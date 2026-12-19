/********************
腳本名:VelUI
版本號:1-0.8
通  道:Alpha
作　者:龍翔翎(Velade)

更新日期:2021-11-29
********************/
function libvelui_init(){
  let stylearea = document.querySelector("#libvelui_insidestyle");
  stylearea.textContent = `
    :root {
      --vel-yescolor-light: #00C853; /*亮色主题肯定颜色*/
      --vel-nocolor-light: #C62828; /*亮色主题否定颜色*/
      --vel-yescolor-dark: #2E7D32; /*暗色主题肯定颜色*/
      --vel-nocolor-dark: #B71C1C; /*暗色主题否定颜色*/
      --vel-bgcolor-light: rgba(253,253,253,0.5); /*亮色主题普通背景*/
      --vel-bgcolor-dark: rgba(55,71,79,0.5); /*暗色主题普通背景*/
      --vel-bgcolor-light-solid: rgb(253,253,253); /*亮色主题实体背景*/
      --vel-bgcolor-dark-solid: rgb(55,71,79); /*暗色主题实体背景*/
      --vel-fgcolor-light: black; /*亮色主题文本颜色*/
      --vel-fgcolor-dark: rgb(253,253,253); /*暗色主题文本颜色*/
    }
  ` + stylearea.textContent;
}

window.addEventListener("load",libvelui_init);

class VDiv extends HTMLElement {
  constructor() {
    super();
  }
  connectedCallback() {
    if(document.querySelectorAll("#libvelui_insidestyle").length < 1){
      let style = document.createElement("style");
      style.id = "libvelui_insidestyle";
      document.querySelector("head").insertBefore(style,document.querySelector("title"));
    }
    let bgtype = this.getAttribute("bgtype");
    let stylearea = document.querySelector("#libvelui_insidestyle");
    stylearea.innerText = stylearea.innerText.replace(/\/\*\>\>\>\>v-div\*\/[\w\W]+?\/\*\<\<\<\<v-div\*\//,``);
    let tmp_style = `
    /*>>>>v-div*/
    v-div {
      display: block;
      border-radius: 10px;
      box-shadow: 0 0 10px rgba(0,0,0,.5);
      box-sizing: border-box;
      padding: 10px;
      backdrop-filter: blur(30px);
      background-color: var(--vel-bgcolor-light);
      color: var(--vel-fgcolor-light);
    }
    v-div[theme=dark] {
      background-color: var(--vel-bgcolor-dark);
      color: var(--vel-fgcolor-dark);
    }
    v-div[bgtype=solid] {
      background-color: var(--vel-bgcolor-light-solid);
    }
    v-div[theme=dark][bgtype=solid] {
      background-color: var(--vel-bgcolor-dark-solid);
    }
    v-div[bgtype=clean] {
      background-color: transparent;
    }
    v-div[bgtype=none] {
      background-color: transparent;
      backdrop-filter: none;
    }
    /*<<<<v-div*/`;
    if(!CSS.supports("backdrop-filter","blur(30px)") && (bgtype == "clean" || bgtype == null || bgtype == "")){
      this.setAttribute("bgtype","solid");
    }
    tmp_style = tmp_style.replaceAll(/[\r\n]|\s{2,}/g,"");
    stylearea.innerText = stylearea.innerText += tmp_style;
  }
}
window.customElements.define('v-div', VDiv);

class VSpan extends HTMLElement {
  constructor() {
    super();
  }
  connectedCallback() {
    if(document.querySelectorAll("#libvelui_insidestyle").length < 1){
      let style = document.createElement("style");
      style.id = "libvelui_insidestyle";
      document.querySelector("head").insertBefore(style,document.querySelector("title"));
    }
    let bgtype = this.getAttribute("bgtype");
    let stylearea = document.querySelector("#libvelui_insidestyle");
    stylearea.innerText = stylearea.innerText.replace(/\/\*\>\>\>\>v-span\*\/[\w\W]+?\/\*\<\<\<\<v-span\*\//,``);
    let tmp_style = `
    /*>>>>v-span*/
    v-span {
      display: inline-block;
      border-radius: 10px;
      box-shadow: 0 0 10px rgba(0,0,0,.5);
      box-sizing: border-box;
      padding: 10px;
      color: var(--vel-fgcolor-light);
    }
    v-span[theme=dark] {
      color: var(--vel-fgcolor-dark);
    }
    v-span[bgtype=vel] {
      background-color: var(--vel-bgcolor-light);
      backdrop-filter: blur(30px);
    }
    v-span[theme=dark][bgtype=vel] {
      background-color: var(--vel-bgcolor-dark);
    }
    v-span[bgtype=solid] {
      background-color: var(--vel-bgcolor-light-solid);
    }
    v-span[theme=dark][bgtype=solid] {
      background-color: var(--vel-bgcolor-dark-solid);
    }
    v-span[bgtype=clean] {
      background-color: transparent;
      backdrop-filter: blur(30px);
    }
    /*<<<<v-span*/`;
    if(!CSS.supports("backdrop-filter","blur(30px)") && (bgtype == "clean" || bgtype == "vel")){
      this.setAttribute("bgtype","solid");
    }
    tmp_style = tmp_style.replaceAll(/[\r\n]|\s{2,}/g,"");
    stylearea.innerText = stylearea.innerText += tmp_style;
  }
}
window.customElements.define('v-span', VSpan);

class VButton extends HTMLElement {
  constructor() {
    super();
  }
  connectedCallback() {
    if(document.querySelectorAll("#libvelui_insidestyle").length < 1){
      let style = document.createElement("style");
      style.id = "libvelui_insidestyle";
      document.querySelector("head").insertBefore(style,document.querySelector("title"));
    }
    let bgtype = this.getAttribute("bgtype");
    let stylearea = document.querySelector("#libvelui_insidestyle");
    stylearea.innerText = stylearea.innerText.replace(/\/\*\>\>\>\>v-button\*\/[\w\W]+?\/\*\<\<\<\<v-button\*\//,``);
    let tmp_style = `
    /*>>>>v-button*/
    v-button {
      display:inline-flex;
      justify-content: center;
      align-items: center;
      border-radius: 1000px;
      box-shadow: 0 0 5px rgba(0,0,0,.5);
      box-sizing: border-box;
      padding: 5px 10px;
      backdrop-filter: blur(30px);
      color: var(--vel-fgcolor-light);
      background-color: var(--vel-bgcolor-light);
      cursor: default;
      transition: 300ms;
    }
    v-button[theme=dark] {
      color: var(--vel-fgcolor-dark);
      background-color: var(--vel-bgcolor-dark);
    }
    v-button:hover {
      box-shadow: 0 0 10px rgba(0,0,0,.5);
      filter: brighness(1.1);
    }
    v-button:active {
      box-shadow: 0 0 2px rgba(0,0,0,.5);
      filter: brighness(0.8);
    }
    v-button[bgtype=solid] {
      background-color: var(--vel-bgcolor-light-solid);
    }
    v-button[theme=dark][bgtype=solid] {
      background-color: var(--vel-bgcolor-dark-solid);
    }
    v-button[bgtype=clean] {
      background-color: transparent;
      backdrop-filter: blur(30px);
    }
    v-button[bgtype=none] {
      background-color: transparent;
      backdrop-filter: none;
    }
    v-button[size=large] {
      border-radius: 10px;
    }
    /*<<<<v-button*/`;
    if(!CSS.supports("backdrop-filter","blur(30px)") && (bgtype == "clean" || bgtype == null || bgtype == "")){
      this.setAttribute("bgtype","solid");
    }
    tmp_style = tmp_style.replaceAll(/[\r\n]|\s{2,}/g,"");
    stylearea.innerText = stylearea.innerText += tmp_style;
  }
}
window.customElements.define('v-button', VButton);

class VTextbox extends HTMLElement {
  constructor() {
    super();
    let shadow = this.attachShadow({mode: 'open'});
    let input = document.createElement("input");
    let style = document.createElement("style");
    style.textContent = `input {
      display:inline-block;
      width:100%;
      height: 100%;
      background: transparent;
      box-sizing: border-box;
      margin:0;
      border: none;
      vertical-align: text-bottom;
      color: var(--vel-fgcolor---wait-val)
    }
    input:focus {
      outline: none;
      border: none;
    }
    `;
    shadow.appendChild(style);
    shadow.appendChild(input);
  }
  connectedCallback() {
    if(document.querySelectorAll("#libvelui_insidestyle").length < 1){
      let style = document.createElement("style");
      style.id = "libvelui_insidestyle";
      document.querySelector("head").insertBefore(style,document.querySelector("title"));
    }
    let bgtype = this.getAttribute("bgtype");
    let themecolor = this.getAttribute("theme") || "light";
    setTimeout((th,themecolor)=>{
      th.shadowRoot.querySelector("style").textContent = th.shadowRoot.querySelector("style").textContent.replaceAll("--wait-val",themecolor);
    },0,this,themecolor);
    let stylearea = document.querySelector("#libvelui_insidestyle");
    stylearea.innerText = stylearea.innerText.replace(/\/\*\>\>\>\>v-text\*\/[\w\W]+?\/\*\<\<\<\<v-text\*\//,``);
    let tmp_style = `
    /*>>>>v-text*/
    v-text {
      display: inline-block;
      border-radius: 1000px;
      box-shadow: 0 0 5px rgba(0,0,0,.5);
      box-sizing: border-box;
      padding: 5px 10px;
      backdrop-filter: blur(30px);
      background-color: var(--vel-bgcolor-light);
      color: var(--vel-fgcolor-light);
      cursor: default;
      transition: 300ms;
    }
    v-text[theme=dark] {
      background-color: var(--vel-bgcolor-dark);
      color: var(--vel-fgcolor-dark);
    }
    v-text:focus-within {
      box-shadow: 0 0 10px rgba(0,0,0,.5);
    }
    v-text[bgtype=solid] {
      background-color: var(--vel-bgcolor-light-solid);
    }
    v-text[theme=dark][bgtype=solid] {
      background-color: var(--vel-bgcolor-dark-solid);
    }
    v-text[bgtype=clean] {
      background-color: transparent;
      backdrop-filter: blur(30px);
    }
    v-text[bgtype=none] {
      background-color: transparent;
      backdrop-filter: none;
    }
    v-text[size=large] {
      border-radius: 10px;
    }
    /*<<<<v-text*/`;
    if(!CSS.supports("backdrop-filter","blur(30px)") && (bgtype == "clean" || bgtype == null || bgtype == "")){
      this.setAttribute("bgtype","solid");
    }
    tmp_style = tmp_style.replaceAll(/[\r\n]|\s{2,}/g,"");
    stylearea.innerText = stylearea.innerText += tmp_style;
    let inputbox = this.shadowRoot.querySelector("input");
    inputbox.setAttribute("type",this.getAttribute("type"));
    inputbox.setAttribute("value",(this.getAttribute("value") || ""));
    inputbox.setAttribute("placeholder",(this.getAttribute("placeholder") || ""));
    let align = this.getAttribute("align") || "left";
    inputbox.style.textAlign = align;
    let lefticon = this.getAttribute("lefticon") || null;
    if(lefticon != null) {
      let lefticon_res = document.createElement("img");
      lefticon_res.src = lefticon;
      let imgstyle = document.createElement("style");
      imgstyle.textContent = `img {
        width: ${inputbox.offsetHeight}px;
        height: ${inputbox.offsetHeight}px;
        vertical-align: text-bottom;
      }`;
      this.shadowRoot.insertBefore(imgstyle,inputbox);
      this.shadowRoot.insertBefore(lefticon_res,inputbox);
      let lefticonaction = this.getAttribute("lefticonaction") || null;
      if(lefticonaction != ""){
        lefticon_res.onclick = function(){
          eval(lefticonaction);
        };
      }
    }
    let righticon = this.getAttribute("righticon") || null;
    if(righticon != null) {
      let righticon_res = document.createElement("img");
      righticon_res.src = righticon;
      let imgstyle = document.createElement("style");
      imgstyle.textContent = `img {
        width: ${inputbox.offsetHeight}px;
        height: ${inputbox.offsetHeight}px;
        vertical-align: text-bottom;
      }`;
      this.shadowRoot.appendChild(imgstyle,inputbox);
      this.shadowRoot.appendChild(righticon_res,inputbox);
      let righticonaction = this.getAttribute("righticonaction") || null;
      if(righticonaction != ""){
        righticon_res.onclick = function(){
          eval(righticonaction);
        };
      }
    }
    if(lefticon && righticon){
      inputbox.style.width = `calc(100% - ${inputbox.offsetHeight*2}px)`;
    }else if(lefticon || righticon){
      inputbox.style.width = `calc(100% - ${inputbox.offsetHeight}px)`;
    }
    let th = this;
    this.shadowRoot.querySelector("input").addEventListener("change",function(){
      th.dispatchEvent(new Event("change"));
    })
    this.shadowRoot.querySelector("input").addEventListener("blur",function(){
      th.dispatchEvent(new Event("blur"));
    })
    this.shadowRoot.querySelector("input").addEventListener("input",function(){
      th.dispatchEvent(new Event("input"));
    })
  }
  get value() {
    return this.shadowRoot.querySelector("input").value;
  }
  set value(val) {
    return this.shadowRoot.querySelector("input").value = val;
  }
  get type() {
    return this.shadowRoot.querySelector("input").getAttribute("type");
  }
  set type(val) {
    return this.shadowRoot.querySelector("input").setAttribute("type",val);
  }
  get placehoder() {
    return this.shadowRoot.querySelector("input").getAttribute("placehoder");
  }
  set placehoder(val) {
    return this.shadowRoot.querySelector("input").setAttribute("placehoder",val);
  }
}
window.customElements.define('v-text', VTextbox);

class VSwitch extends HTMLElement {
  constructor() {
    super();
    let shadow = this.attachShadow({mode: 'open'});
    let label = document.createElement("label");
    let title = document.createElement("span");
    let bg = document.createElement("div");
    let dot = document.createElement("span");
    let style = document.createElement("style");
    dot.id = "dot";
    title.id = "title";
    bg.id = "bg";
    style.textContent = `
    label {
      display: inline-flex;
      position: relative;
      justify-content: flex-start;
      align-items: center;
      flex-shrink: 0;
      height: 100%;
    }
    #title {
      display: block;
      margin-left: 5px;
    }
    #bg {
      display:block;
      position: relative;
      height: 16px;
      width: 32px;
      background-color: var(--vel-nocolor---wait-val);
      box-shadow: 0 0 5px rgba(0,0,0,.5);
      transition: 500ms;
      border-radius: 1000px;
    }
    #bg[checked=yes] {
      background-color: var(--vel-yescolor---wait-val);
    }
    #bg #dot {
      display: block;
      position: absolute;
      top: 0;
      left: 0;
      height: 16px;
      width: 16px;
      box-sizing: border-box;
      box-shadow: 0 0 5px rgba(0,0,0,.5);
      border-radius: 100%;
      transition: 500ms;
      background-color: var(--vel-bgcolor---wait-val-solid);
    }
    #bg[checked=yes] #dot {
      left: 100%;
      transform: translate(-100%);
    }
    `;
    shadow.appendChild(style);
    shadow.appendChild(label);
    shadow.querySelector("label").appendChild(bg);
    shadow.querySelector("label").appendChild(title);
    shadow.querySelector("#bg").appendChild(dot);
  }
  connectedCallback() {
    if(document.querySelectorAll("#libvelui_insidestyle").length < 1){
      let style = document.createElement("style");
      style.id = "libvelui_insidestyle";
      document.querySelector("head").insertBefore(style,document.querySelector("title"));
    }
    let themecolor = this.getAttribute("theme") || "light";
    setTimeout((th,themecolor)=>{
      th.shadowRoot.querySelector("style").textContent = th.shadowRoot.querySelector("style").textContent.replaceAll("--wait-val",themecolor);
    },0,this,themecolor);
    let stylearea = document.querySelector("#libvelui_insidestyle");
    stylearea.innerText = stylearea.innerText.replace(/\/\*\>\>\>\>v-switch\*\/[\w\W]+?\/\*\<\<\<\<v-switch\*\//,``);
    let tmp_style = `
    /*>>>>v-switch*/
    v-switch {
      display: inline-block;
      position: relative;
      min-height: 16px;
      border-radius: 1000px;
      cursor: default;
    }
    /*<<<<v-switch*/`;
    tmp_style = tmp_style.replaceAll(/[\r\n]|\s{2,}/g,"");
    stylearea.innerText = stylearea.innerText += tmp_style;

    setTimeout((th)=>{
      th.shadowRoot.querySelector("#title").textContent = th.textContent;
    },0,this);

    this.addEventListener("click",function(){
      if(this.getAttribute("checked")=="yes"){
        this.setAttribute("checked","no");
        this.shadowRoot.querySelector("#bg").setAttribute("checked","no");
      }else{
        this.setAttribute("checked","yes");
        this.shadowRoot.querySelector("#bg").setAttribute("checked","yes");
      }
      this.dispatchEvent(new Event("change"));
    })
    if(this.getAttribute("checked")=="yes"){
      this.shadowRoot.querySelector("#bg").setAttribute("checked","yes");
    }else{
      this.shadowRoot.querySelector("#bg").setAttribute("checked","no");
    }
  }
  get value(){
    return (this.getAttribute("checked")=="yes")?this.getAttribute("value"):null;
  }
  get checked(){
    return (this.getAttribute("checked")=="yes")?true:false;
  }
  set checked(val){
    if (typeof val != "boolean") {
      val = !!val;
    }
    if(val == true){
      this.setAttribute("checked","yes");
      this.shadowRoot.querySelector("#bg").setAttribute("checked","yes");
    }else{
      this.setAttribute("checked","no");
      this.shadowRoot.querySelector("#bg").setAttribute("checked","no");
    }
  }
}
window.customElements.define('v-switch', VSwitch);

class VCheck extends HTMLElement {
  constructor() {
    super();
    let shadow = this.attachShadow({mode: 'open'});
    let label = document.createElement("label");
    let title = document.createElement("span");
    let bg = document.createElement("div");
    let dot = document.createElement("span");
    let style = document.createElement("style");
    dot.id = "dot";
    title.id = "title";
    bg.id = "bg";
    style.textContent = `
    label {
      display: inline-flex;
      position: relative;
      justify-content: flex-start;
      align-items: center;
      flex-shrink: 0;
      height: 100%;
    }
    #title {
      display: block;
      margin-left: 5px;
    }
    #bg {
      display:block;
      position: relative;
      height: 16px;
      width: 16px;
      box-shadow: 0 0 5px rgba(0,0,0,.5);
      transition: 500ms;
      border-radius: 100%;
      background-color: var(--vel-bgcolor---wait-val-solid);
    }
    #bg[checked=yes] {
      background-color: var(--vel-yescolor---wait-val);
    }
    #bg #dot {
      display: block;
      position: absolute;
      top: -10%;
      left: 0;
      height: 16px;
      width: 8px;
      box-sizing: border-box;
      border-width: 0 2px 2px 0;
      border-color: white;
      border-style: solid;
      opacity: 0;
      transform-origin: 100% 100%;
      transform: rotate(0deg);
      transition: 500ms;
    }
    #bg[checked=yes] #dot {
      opacity: 1;
      transform: rotate(45deg);
    }
    `;
    shadow.appendChild(style);
    shadow.appendChild(label);
    shadow.querySelector("label").appendChild(bg);
    shadow.querySelector("label").appendChild(title);
    shadow.querySelector("#bg").appendChild(dot);
  }
  connectedCallback() {
    if(document.querySelectorAll("#libvelui_insidestyle").length < 1){
      let style = document.createElement("style");
      style.id = "libvelui_insidestyle";
      document.querySelector("head").insertBefore(style,document.querySelector("title"));
    }
    let themecolor = this.getAttribute("theme") || "light";
    setTimeout((th,themecolor)=>{
      th.shadowRoot.querySelector("style").textContent = th.shadowRoot.querySelector("style").textContent.replaceAll("--wait-val",themecolor);
    },0,this,themecolor);
    let stylearea = document.querySelector("#libvelui_insidestyle");
    stylearea.innerText = stylearea.innerText.replace(/\/\*\>\>\>\>v-check\*\/[\w\W]+?\/\*\<\<\<\<v-check\*\//,``);
    let tmp_style = `
    /*>>>>v-check*/
    v-check {
      display: inline-block;
      position: relative;
      min-height: 16px;
      border-radius: 1000px;
      cursor: default;
    }
    /*<<<<v-check*/`;
    tmp_style = tmp_style.replaceAll(/[\r\n]|\s{2,}/g,"");
    stylearea.innerText = stylearea.innerText += tmp_style;

    setTimeout((th)=>{
      th.shadowRoot.querySelector("#title").textContent = th.textContent;
    },0,this);

    this.addEventListener("click",function(){
      if(this.getAttribute("checked")=="yes"){
        this.setAttribute("checked","no");
        this.shadowRoot.querySelector("#bg").setAttribute("checked","no");
      }else{
        this.setAttribute("checked","yes");
        this.shadowRoot.querySelector("#bg").setAttribute("checked","yes");
      }
    })
    if(this.getAttribute("checked")=="yes"){
      this.shadowRoot.querySelector("#bg").setAttribute("checked","yes");
    }else{
      this.shadowRoot.querySelector("#bg").setAttribute("checked","no");
    }
  }
  get value(){
    return (this.getAttribute("checked")=="yes")?this.getAttribute("value"):null;
  }
  get checked(){
    return (this.getAttribute("checked")=="yes")?true:false;
  }
  set checked(val){
    if (typeof val != "boolean") {
      val = !!val;
    }
    if(val == true){
      this.setAttribute("checked","yes");
      this.shadowRoot.querySelector("#bg").setAttribute("checked","yes");
    }else{
      this.setAttribute("checked","no");
      this.shadowRoot.querySelector("#bg").setAttribute("checked","no");
    }
  }
}
window.customElements.define('v-check', VCheck);

class VRadio extends HTMLElement {
  constructor() {
    super();
    let shadow = this.attachShadow({mode: 'open'});
    let label = document.createElement("label");
    let title = document.createElement("span");
    let bg = document.createElement("div");
    let style = document.createElement("style");
    title.id = "title";
    bg.id = "bg";
    style.textContent = `
    label {
      display: inline-flex;
      position: relative;
      justify-content: flex-start;
      align-items: center;
      flex-shrink: 0;
      height: 100%;
    }
    #title {
      display: block;
      margin-left: 5px;
    }
    #bg {
      display:block;
      position: relative;
      height: 16px;
      width: 16px;
      background-color: var(--vel-bgcolor---wait-val-solid);
      box-shadow: 0 0 5px var(--vel-yescolor---wait-val);
      transition: 500ms;
      border-radius: 100%;
    }
    #bg[checked=yes] {
      background-color: var(--vel-yescolor---wait-val);
    }
    `;
    shadow.appendChild(style);
    shadow.appendChild(label);
    shadow.querySelector("label").appendChild(bg);
    shadow.querySelector("label").appendChild(title);
  }
  connectedCallback() {
    if(document.querySelectorAll("#libvelui_insidestyle").length < 1){
      let style = document.createElement("style");
      style.id = "libvelui_insidestyle";
      document.querySelector("head").insertBefore(style,document.querySelector("title"));
    }
    let themecolor = this.getAttribute("theme") || "light";
    setTimeout((th,themecolor)=>{
      th.shadowRoot.querySelector("style").textContent = th.shadowRoot.querySelector("style").textContent.replaceAll("--wait-val",themecolor);
    },0,this,themecolor);
    let stylearea = document.querySelector("#libvelui_insidestyle");
    stylearea.innerText = stylearea.innerText.replace(/\/\*\>\>\>\>v-radio\*\/[\w\W]+?\/\*\<\<\<\<v-radio\*\//,``);
    let tmp_style = `
    /*>>>>v-radio*/
    v-radio {
      display: inline-block;
      position: relative;
      min-height: 16px;
      border-radius: 1000px;
      cursor: default;
    }
    /*<<<<v-radio*/`;
    tmp_style = tmp_style.replaceAll(/[\r\n]|\s{2,}/g,"");
    stylearea.innerText = stylearea.innerText += tmp_style;

    setTimeout((th)=>{
      th.shadowRoot.querySelector("#title").textContent = th.textContent;
      th.shadowRoot.querySelector("#bg").setAttribute("checked",this.getAttribute("checked"));
    },0,this);

    this.addEventListener("click",function(){
      let tname = this.getAttribute("name");
      let groupitems = document.querySelectorAll(`v-radio[name=${tname}]`);
      let th= this;
      groupitems.forEach((item, i) => {
        if(item == th){
          item.setAttribute("checked","yes");
          item.shadowRoot.querySelector("#bg").setAttribute("checked","yes");
        }else{
          item.setAttribute("checked","no");
          item.shadowRoot.querySelector("#bg").setAttribute("checked","no");
        }
      });
    })

    
  }
  get value(){
    let tname = this.getAttribute("name");
    return (document.querySelector(`v-radio[name=${tname}][checked=yes]`))?document.querySelector(`v-radio[name=${tname}][checked=yes]`).getAttribute("value") : null;
  }
  set value(val){
    let tname = this.getAttribute("name");
    let groupitems = document.querySelectorAll(`v-radio[name=${tname}]`);
    groupitems.forEach((item, i) => {
      if(item.getAttribute("value") == val){
        item.setAttribute("checked","yes");
        item.shadowRoot.querySelector("#bg").setAttribute("checked","yes");
      }else{
        item.setAttribute("checked","no");
        item.shadowRoot.querySelector("#bg").setAttribute("checked","no");
      }
    });
  }
  get checked(){
    return (this.getAttribute("checked")=="yes")?true:false;
  }
  set checked(val){
    let tname = this.getAttribute("name");
    let groupitems = document.querySelectorAll(`v-radio[name=${tname}]`);
    groupitems.forEach((item, i) => {
      if(item.getAttribute("value") == val){
        item.setAttribute("checked","yes");
      }else{
        item.setAttribute("checked","no");
      }
    });
  }
}
window.customElements.define('v-radio', VRadio);

class VSelect extends HTMLElement {
  constructor() {
    super();
    let shadow = this.attachShadow({mode:"open"});
    let show = document.createElement("span");
    let arrow = document.createElement("span");
    let list = document.createElement("div");
    let style = document.createElement("style");
    let listcontent = document.createElement("div");
    show.id = "show";
    arrow.id = "arrow";
    list.id = "list";
    listcontent.id = "listcontent";
    style.textContent = `
    #show {
      display: block;
      position: relative;
      float: left;
      width: calc(100% - 17px);
      height: 28px;
      line-height: 28px;
      box-sizing: border-box;
      padding: 0 0 0 8px;
      z-index: 2;
      color: var(--vel-fgcolor---wait-val);
    }
    #arrow {
      display: block;
      position: relative;
      float: right;
      width: 12px;
      height: 12px;
      margin-right: 5px;
      background-color: var(--vel-fgcolor---wait-val);
      clip-path: polygon(0 0,75% 50%,0 100%);
      transform-origin: 25% 50%;
      transition: 300ms;
      z-index: 2;
    }
    #arrow[show=yes] {
      transform: rotate(90deg);
    }
    #list {
      display: block;
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      background-color: var(--vel-bgcolor---wait-val);
      backdrop-filter: blur(30px);
      border-radius: 14px;
      z-index: 1;
      transition: 300ms;
      box-shadow: 0 0 5px rgba(0,0,0,.5);
    }
    #list[bgtype=solid] {
      background-color: var(--vel-bgcolor---wait-val-solid);
    }
    #list[bgtype=clean] {
      background-color: transparent;
      backdrop-filter: blur(30px);
    }
    #list[bgtype=none] {
      background-color: transparent;
      backdrop-filter: none;
    }
    #list[show=yes] {
      border-radius: 10px;
      box-shadow: 0 0 10px rgba(0,0,0,.5);
    }
    #list #listcontent {
      display: block;
      width: 100%;
      height: auto;
      max-height: 0px;
      margin-top: 28px;
      overflow: auto;
      transition: 300ms;
      box-sizing: border-box;
    }

    #list[show=yes] #listcontent {
      max-height: 200px;
    }

    ::-webkit-scrollbar {
        width: 4px;
        height: 4px;
    }

    ::-webkit-scrollbar-thumb:vertical {
      background-color: #CECECE;
      border-radius: 100px 100px 100px 100px;
    }
    ::-webkit-scrollbar-thumb:horizontal {
      background-color: #CECECE;
      border-radius: 100px 100px 100px 100px;
    }

    ::-webkit-scrollbar-thumb:hover {
      background-color: #888;
    }

    ::-webkit-scrollbar-track {
      background: transparent;
      border-radius: 3px;
    }
    * {
      scrollbar-color: #CECECE;
      scrollbar-width: thin;
      
    }
    .listitem {
      display: block;
      width:100%;
      height: 28px;
      line-height: 28px;
      box-sizing: border-box;
      padding: 0 5px;
      color: var(--vel-fgcolor---wait-val);
    }
    `;
    shadow.appendChild(style);
    shadow.appendChild(show);
    shadow.appendChild(arrow);
    shadow.appendChild(list);
    shadow.querySelector("#list").appendChild(listcontent);
  }
  connectedCallback() {
    this.setAttribute("tabindex","1");
    if(document.querySelectorAll("#libvelui_insidestyle").length < 1){
      let style = document.createElement("style");
      style.id = "libvelui_insidestyle";
      document.querySelector("head").insertBefore(style,document.querySelector("title"));
    }
    let bgtype = this.getAttribute("bgtype");
    let themecolor = this.getAttribute("theme") || "light";
    setTimeout((th,themecolor)=>{
      th.shadowRoot.querySelector("style").textContent = th.shadowRoot.querySelector("style").textContent.replaceAll("--wait-val",themecolor);
    },0,this,themecolor);
    let stylearea = document.querySelector("#libvelui_insidestyle");
    stylearea.innerText = stylearea.innerText.replace(/\/\*\>\>\>\>v-select\*\/[\w\W]+?\/\*\<\<\<\<v-select\*\//,``);
    let tmp_style = `
    /*>>>>v-select*/
    v-select {
      display: inline-flex;
      position: relative;
      justify-content: center;
      align-items: center;
      flex-wrap: wrap;
      width: 150px;
      min-height: 28px;
      border-radius: 20px;
      box-sizing: border-box;
      padding: 0;
      cursor: default;
      transition: 300ms;
    }
    /*<<<<v-select*/`;
    if(!CSS.supports("backdrop-filter","blur(30px)") && (bgtype == "clean" || bgtype == null || bgtype == "")){
      this.setAttribute("bgtype","solid");
    }
    tmp_style = tmp_style.replaceAll(/[\r\n]|\s{2,}/g,"");
    stylearea.innerText = stylearea.innerText += tmp_style;
    setTimeout((th)=>{
      let options = th.querySelectorAll("v-option");
      th.shadowRoot.querySelector("#listcontent").innerHTML = "";
      options.forEach((item, i) => {
        let listitem = document.createElement("div");
        listitem.setAttribute("class","listitem");
        listitem.setAttribute("value",item.getAttribute("value"));
        listitem.textContent = item.textContent;
        th.shadowRoot.querySelector("#listcontent").appendChild(listitem);
      });

      let defaultchecked = th.querySelectorAll("v-option[checked]");
      defaultchecked = Object.values(defaultchecked).pop();
      th.setAttribute("value", defaultchecked.getAttribute("value"));
      th.shadowRoot.querySelector("#show").textContent = defaultchecked.textContent;
      th.shadowRoot.querySelector("#list").setAttribute("bgtype",th.getAttribute("bgtype"));
    },0,this)

    this.addEventListener("click",function(e){
      if(this.getAttribute("show") != "yes"){
        this.setAttribute("show","yes");
        this.shadowRoot.querySelector("#list").setAttribute("show","yes");
        this.shadowRoot.querySelector("#arrow").setAttribute("show","yes");
      }else{
        let realclick = e.path[0];
        if(realclick.className == "listitem"){
          let val = realclick.getAttribute("value")
          this.setAttribute("value", val);
          this.shadowRoot.querySelector("#show").textContent = realclick.textContent;
          this.querySelectorAll("v-option").forEach((item,i)=>{
            if(item.getAttribute("value") == val){
              item.setAttribute("checked","");
            }else{
              item.removeAttribute("checked");
            }
          })
          this.blur();
        }
      }
    },true)

    this.addEventListener("blur",function(){
      if(this.getAttribute("show") == "no") return;
      this.setAttribute("show","no");
      this.shadowRoot.querySelector("#list").setAttribute("show","no");
      this.shadowRoot.querySelector("#arrow").setAttribute("show","no");
    })
  }
  get value(){
    return this.getAttribute("value");
  }
  set value(val){
    let option = this.querySelector(`v-option[value='${val}']`);
    if(option != null){
      this.setAttribute("value", option.getAttribute("value"));
      this.shadowRoot.querySelector("#show").textContent = option.textContent;
    }
  }
  get bgtype(){
    return this.getAttribute("bgtype");
  }

  set bgtype(val){
    this.setAttribute("bgtype",val);
    th.shadowRoot.querySelector("#list").setAttribute("bgtype",val);
  }
}
window.customElements.define('v-select', VSelect);

class VFile extends HTMLElement {
  constructor() {
    super();
    let shadow = this.attachShadow({mode: 'open'});
    let file = document.createElement("input");
    file.setAttribute("type","file");
    let label = document.createElement("div");
    let style = document.createElement("style");
    style.textContent = `
    input {
      dislpay: block;
      float: left;
      width: 0;
      height: 0;
      padding: 0;
      margin: 0;
      border: none;
      outline: none;
    }
    input:focus {
      border: none;
      outline: none;
    }
    div {
      display:flex;
      justify-content: center;
      align-items: center;
      width: 100%;
      height: 100%;
      border-radius: 10px;
      background-size: contain;
      background-repeat: no-repeat;
      background-position: center;
    }
    `;
    shadow.appendChild(style);
    shadow.appendChild(file);
    shadow.appendChild(label);
  }
  connectedCallback() {
    let th = this;
    if(document.querySelectorAll("#libvelui_insidestyle").length < 1){
      let style = document.createElement("style");
      style.id = "libvelui_insidestyle";
      document.querySelector("head").insertBefore(style,document.querySelector("title"));
    }
    let stylearea = document.querySelector("#libvelui_insidestyle");
    let bgtype = this.getAttribute("bgtype");
    let perview = this.getAttribute("perview") || "no";
    stylearea.innerText = stylearea.innerText.replace(/\/\*\>\>\>\>v-file\*\/[\w\W]+?\/\*\<\<\<\<v-file\*\//,``);
    let tmp_style = `
    /*>>>>v-file*/
    v-file {
      display: inline-block;
      position: relative;
      border-radius: 1000px;
      box-shadow: 0 0 5px rgba(0,0,0,.5);
      box-sizing: border-box;
      padding: 5px 10px;
      color: var(--vel-fgcolor-light);
      background-color: var(--vel-bgcolor-light);
      backdrop-filter: blur(30px);
      cursor: default;
      transition: 500ms;
    }
    v-file[perview=yes] {
      border-radius: 10px;
      padding: 5px;
    }
    v-file[theme=dark] {
      color: var(--vel-fgcolor-dark);
      background-color: var(--vel-bgcolor-dark);
    }
    v-file[bgtype=solid] {
      background-color: var(--vel-bgcolor-light-solid);
    }
    v-file[theme=dark][bgtype=solid] {
      background-color: var(--vel-bgcolor-dark-solid);
    }
    v-file[bgtype=clean] {
      background-color: transparent;
      backdrop-filter: blur(30px);
    }
    v-file[bgtype=none] {
      background-color: transparent;
      backdrop-filter: none;
    }
    v-file[size=large] {
      border-radius: 10px;
    }
    /*<<<<v-file*/`;
    if(!CSS.supports("backdrop-filter","blur(30px)") && (bgtype == "clean" || bgtype == null || bgtype == "")){
      this.setAttribute("bgtype","solid");
    }
    tmp_style = tmp_style.replaceAll(/[\r\n]|\s{2,}/g,"");
    stylearea.innerText = stylearea.innerText += tmp_style;
    this.shadowRoot.querySelector("input").setAttribute("accept",this.getAttribute("accept"));
    setTimeout(()=>{
      this.shadowRoot.querySelector("div").textContent = this.textContent;
    },0)
    

    this.addEventListener("click",function(){
      this.shadowRoot.querySelector("input").click();
    })
    this.shadowRoot.querySelector("input").addEventListener("change",function(){
      if(this.files.length == 0){
        this.parentNode.querySelector("div").setAttribute("style",`background-image: none;`);
        this.parentNode.querySelector("div").textContent = th.textContent;
        return;
      }
      if(perview == "yes"){
        let _this = this;
        let file = this.files[0];
        let reader = new FileReader();
        this.parentNode.querySelector("div").textContent = "Loading...";
        reader.readAsDataURL(file);
        reader.onload = function(e){
          _this.parentNode.querySelector("div").setAttribute("style",`background-image: url(${e.target.result});`);
          _this.parentNode.querySelector("div").textContent = "";
        }
      }else{
        this.parentNode.querySelector("div").textContent = this.files[0].name;
      }
    })
    this.addEventListener("dragenter", function (e) {
      e.preventDefault();
    });
    this.addEventListener("dragover", function (e) {
      e.preventDefault();
    });
    this.addEventListener("drop", function (e) {
      e.preventDefault();
      this.shadowRoot.querySelector("input").files = e.dataTransfer.files;
      this.shadowRoot.querySelector("input").dispatchEvent(new Event("change"));
    })
  }
  get files(){
    return this.shadowRoot.querySelector("input").files;
  }
  set files(val){
    this.shadowRoot.querySelector("input").value = val;
  }
}
window.customElements.define('v-file', VFile);

class VSlider extends HTMLElement {
  constructor() {
    super();
    let shadow = this.attachShadow({mode: 'open'});
    let bg = document.createElement("div");
    let bg_inside = document.createElement("div");
    let dot = document.createElement("span");
    let defLine = document.createElement("span");
    let style = document.createElement("style");
    dot.id = "dot";
    bg.id = "bg";
    bg_inside.id = "bg_inside";
    defLine.id = "defLine";
    style.textContent = `
    #bg {
      display: block;
      position: absolute;
      height: 4px;
      width: calc(100% - 10px);
      top: 6px;
      left: 5px;
      border-radius: 2px;
      background-color: var(--vel-bgcolor---wait-val-solid);
      z-index: 2;
    }
    #bg #defLine {
      display: none;
      position: absolute;
      height: 4px;
      width: 4px;
      bottom: -6px;
      left: calc(50% - 2px);
      background-color: var(--vel-yescolor---wait-val);
      border-radius: 100%;
      box-shadow: 0 0 5px rgba(0,0,0,0.5);
      transition: transform 200ms;
    }
    #bg #defLine:hover {
      transform: scale(1.5);
    }
    #bg #bg_inside {
      display: block;
      position: absolute;
      height: 4px;
      width: 50%;
      top: 0;
      left: 0;
      border-radius: 2px;
      background-color: var(--vel-yescolor---wait-val);
      z-index: 2;
    }
    #bg #dot {
      display: block;
      position: absolute;
      height: 16px;
      width: 16px;
      top: -6px;
      left: calc(50% - 8px);
      box-shadow: 0 0 5px rgba(0,0,0,0.5);
      box-sizing: border-box;
      background-color: var(--vel-bgcolor---wait-val-solid);
      border-radius: 100%;
      transition: box-shadow 200ms;
      z-index: 1;
    }
    #bg #dot:hover {
      box-shadow: 0 0 10px rgba(0,0,0,0.5);
    }
    #bg #dot:active {
      box-shadow: 0 0 2px rgba(0,0,0,0.5);
    }
    #bg .tick {
      display: block;
      position: absolute;
      bottom: 0px;
      height: 4px;
      width: 1px;
      background-color: rgba(0,0,0,0.7);
      opacity: 50%;
      z-index: 3;
    }
    `;
    shadow.appendChild(style);
    shadow.appendChild(bg);
    shadow.querySelector("#bg").appendChild(bg_inside);
    shadow.querySelector("#bg").appendChild(dot);
    shadow.querySelector("#bg").appendChild(defLine);
  }
  connectedCallback() {
    if(document.querySelectorAll("#libvelui_insidestyle").length < 1){
      let style = document.createElement("style");
      style.id = "libvelui_insidestyle";
      document.querySelector("head").insertBefore(style,document.querySelector("title"));
    }
    let themecolor = this.getAttribute("theme") || "light";
    setTimeout((th,themecolor)=>{
      th.shadowRoot.querySelector("style").textContent = th.shadowRoot.querySelector("style").textContent.replaceAll("--wait-val",themecolor);
    },0,this,themecolor);
    let stylearea = document.querySelector("#libvelui_insidestyle");
    stylearea.innerText = stylearea.innerText.replace(/\/\*\>\>\>\>v-slider\*\/[\w\W]+?\/\*\<\<\<\<v-slider\*\//,``);
    let tmp_style = `
    /*>>>>v-slider*/
    v-slider {
      display: inline-block;
      position: relative;
      height: 16px;
      width: 150px;
      border-radius: 8px;
      cursor: default;
    }
    /*<<<<v-slider*/`;
    tmp_style = tmp_style.replaceAll(/[\r\n]|\s{2,}/g,"");
    stylearea.innerText = stylearea.innerText += tmp_style;

    let thisLFP,thisMin,thisMax,thisStep,thisVal,thisPercent,thisDef,thisTick,defPercent;
    setTimeout(()=>{
      var actualLeft = this.offsetLeft;
      var current = this.offsetParent;
      while (current !== null){
        actualLeft += current.offsetLeft;
        current = current.offsetParent;
      }
      thisLFP = actualLeft;
      thisStep = parseFloat(this.getAttribute("step")) || 0;
      thisMin = parseFloat(this.getAttribute("min")) || 0;
      thisMax = parseFloat(this.getAttribute("Max")) || 100;
      thisVal = this.getAttribute("value");
      thisPercent = this.getAttribute("percent");
      thisDef = this.getAttribute("default");
      defPercent = (thisDef - thisMin) / (thisMax - thisMin) * 100;
      thisTick = this.getAttribute("tick") !== null?true:false;

      if(thisPercent === null && thisVal !== null){
        thisVal = parseFloat(thisVal);
        thisPercent = (thisVal - thisMin) / (thisMax - thisMin) * 100;
      }else if(thisVal === null && thisPercent !== null){
        thisPercent = parseFloat(thisPercent);
        thisVal = thisMin + thisPercent/100 * (thisMax - thisMin);
      }else if(thisVal === null && thisPercent === null){
        thisVal = thisMin;
        thisPercent = 0;
      }else{
        thisVal = parseFloat(thisVal);
        thisPercent = parseFloat(thisPercent);
      }

      this.shadowRoot.querySelector("#dot").style.left = `calc(${thisPercent}% - 8px)`;
      this.shadowRoot.querySelector("#bg_inside").style.width = `${thisPercent}%`;
      this.setAttribute("value",thisVal);
      this.setAttribute("percent",thisPercent);

      if(thisDef !== null){
        this.shadowRoot.querySelector("#defLine").style.display = "block";
        this.shadowRoot.querySelector("#defLine").style.left = `calc(${defPercent}% - 2px)`;
        this.shadowRoot.querySelector("#defLine").addEventListener("click",()=>{
          this.value = thisDef;
        })
      }

      if(thisTick){
        let tickStep = thisStep > 5 ? thisStep : 5;
        for (let pos = tickStep; pos <= 100 - tickStep; pos += tickStep) {
          let tick = document.createElement("span");
          tick.className = "tick";
          tick.style.left = `calc(${pos}% - 0.5px)`;
          this.shadowRoot.querySelector("#bg").appendChild(tick);
        }
      }
    },0)
    
    let isMouseDown = false;
    let thisWidth = this.offsetWidth;
    this.addEventListener("mousedown",(e)=>{
      e.preventDefault();
      isMouseDown = true;
      let percent = (e.pageX - thisLFP - 5) / (thisWidth - 10) * 100;
      this.percent = percent;
    })
    document.addEventListener("mousemove",(e)=>{
      if(isMouseDown){
        let percent = (e.pageX - thisLFP - 5) / (thisWidth - 10) * 100;
        if(percent > 100) percent = 100;
        if(percent < 0) percent = 0; 
        let yu = percent % thisStep;
        if(yu < thisStep/2){
          percent -= yu;
        }else{
          percent += thisStep - yu;
        }
        let newVal = thisMin + percent/100 * (thisMax - thisMin);
        if(Math.abs((thisDef - newVal)) / (thisMax - thisMin) < 0.05){
          newVal = thisDef;
          percent = (newVal - thisMin) / (thisMax - thisMin) * 100;
        }
        this.setAttribute("percent",percent);
        this.setAttribute("value",newVal);
        this.shadowRoot.querySelector("#dot").style.left = `calc(${percent}% - 8px)`;
        this.shadowRoot.querySelector("#bg_inside").style.width = `${percent}%`;
        this.dispatchEvent(new Event("change"));
      }
    })
    document.addEventListener("mouseup",(e)=>{
      isMouseDown = false;
    })
  }
  get percent(){
    return this.getAttribute("percent");
  }
  set percent(percent){
    let thisMin,thisMax,thisStep;
    thisMin = parseFloat(this.getAttribute("min")) || 0;
    thisMax = parseFloat(this.getAttribute("max")) || 100;
    thisStep = parseFloat(this.getAttribute("step")) || 0;
    if(percent > 100) percent = 100;
    if(percent < 0) percent = 0; 
    let yu = percent % thisStep;
    if(yu < thisStep/2){
      percent -= yu;
    }else{
      percent += thisStep - yu;
    }
    this.setAttribute("percent",percent);
    this.setAttribute("value",thisMin + percent/100 * (thisMax - thisMin));
    this.shadowRoot.querySelector("#dot").style.left = `calc(${percent}% - 8px)`;
    this.shadowRoot.querySelector("#bg_inside").style.width = `${percent}%`;
  }
  get value(){
    return this.getAttribute("value");
  }
  set value(val){
    let thisMin,thisMax;
    thisMin = parseFloat(this.getAttribute("min")) || 0;
    thisMax = parseFloat(this.getAttribute("max")) || 100;
    let percent = (val - thisMin) / (thisMax - thisMin) * 100;
    if(percent > 100) {
      percent = 100;
      val = thisMax;
    }else if(percent < 0){
      percent = 0;
      val = thisMin;
    }
    this.setAttribute("value",val);
    this.setAttribute("percent",percent);
    this.shadowRoot.querySelector("#dot").style.left = `calc(${percent}% - 8px)`;
    this.shadowRoot.querySelector("#bg_inside").style.width = `${percent}%`;
  }
}
window.customElements.define('v-slider', VSlider);