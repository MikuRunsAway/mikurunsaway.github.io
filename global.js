let ex_obj = {
    menu_select_list: ["首页", "下载"],
    header_height: "5vh",
    header_bg: "#000",
    text_color: "#fff",
    /**
     * 
     * @param {number} menu_count 
     * @param {HTMLElement} header 
     */
    async InitMenu(menu_count, header) {
        header.style.backgroundColor = this.header_bg;
        header.style.color = this.header_bg;
        header.style.width = "100vw";
        header.style.height = this.header_height;
        header.style.display = "flex";
        header.style.alignItems = "center";
        const logo = document.createElement("img");
        logo.id = "logo";
        logo.src = window.location.origin + "/logo.ico";
        logo.style.height = this.header_height;
        logo.style.flexShrink = "0";
        header.appendChild(logo);
        const nav = document.createElement("nav");
        nav.id = "header_menu";
        nav.style.height = "100%";
        nav.style.flex = "1";
        nav.style.display = "flex";
        nav.style.alignItems = "center";
        const ul = document.createElement("ul");
        ul.id = "header_selectlist";
        ul.style.margin = "0";
        ul.style.height = "100%";
        ul.style.gap = "20px";
        ul.style.display = "flex";
        ul.style.listStyle = "none";
        ul.style.alignItems = "center";
        const menu_set = await (await fetch('/menu-set.json')).json();
        this.menu_select_list.forEach((element, index) => {
            const li = document.createElement("li");
            li.style.display = "flex";
            li.style.alignItems = "center";
            li.style.height = "100%";
            const span = document.createElement("span");
            span.textContent = element;
            span.style.color = this.text_color;
            span.style.display = "flex";
            span.style.alignItems = "center";
            span.style.fontSize = "1.25em";
            if (index === menu_count - 1) {
                span.style.borderBottom = "2px solid " + this.text_color;
            }
            li.appendChild(span);
            li.addEventListener("click", () => {
                window.location.href = menu_set[index];
            });
            ul.appendChild(li);
        });
        nav.appendChild(ul);
        header.appendChild(nav);
    }
}
export default ex_obj;