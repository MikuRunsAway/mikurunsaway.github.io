import ex_obj from '../global.js'
/**
 * @typedef {Object} File
 * @property {string} link
 * @property {string} name
 */
const header = document.querySelector("#container #header");
await ex_obj.InitMenu(2, header);
const versions = /** @type {string[]} */ (await (await fetch('/versions.json')).json());
const version_file = /** @type {Object} */ (await (await fetch('/version-file.json')).json())
console.log(versions);
/**
 * 
 * @param {string[]} vers 
 * @param {File[][]} files 
 */
function addVersions(vers, files) {
    vers.forEach((ver, idx) => {
        const ul = document.querySelector("#container #versions #version-list");
        const li = document.createElement("li");
        const details = document.createElement("details");
        const summary = document.createElement("summary");
        const content = document.createElement("div");
        const files_div = document.createElement("div");
        summary.textContent = ver;
        details.style.border = "1px solid #ddd";
        details.style.padding = "10px";
        details.style.margin = "10px 0";
        details.style.borderRadius = "4px";
        /**
         * 
         * @param {File} file 
         * @returns {HTMLDivElement}
         */
        function createFileDiv(file) {
            const file_div = document.createElement("div");
            const link = document.createElement("a");
            link.href = file.link;
            link.textContent = file.name;
            link.style.display = "block";
            link.style.height = "100%";
            link.style.width = "fit-content";
            file_div.appendChild(link);
            return file_div;
        }
        if (files[idx].length > 1) {
            files[idx].forEach((file, _idx) => {
                const file_div = createFileDiv(file);
                file_div.style.border = "1px solid #747070";
                if (_idx == 0) {
                    file_div.style.borderRadius = "4px 4px 0px 0px";
                }
                else if (_idx != files.length - 1) {
                    file_div.style.borderRadius = "0px 0px 4px 4px";
                }
                files_div.appendChild(file_div);
            });
        } else if (files[idx].length == 1) {
            const file_div = createFileDiv(files[idx][0]);
            file_div.classList.add("content_file");
            files_div.appendChild(file_div);
        } else if (files[idx].length == 0) {
            const file_div = document.createElement("div");
            file_div.textContent = "此版本没打包";
            files_div.appendChild(file_div);
        }
        details.appendChild(summary);
        content.classList.add("content");
        files_div.classList.add("content_files");
        content.appendChild(files_div)
        details.appendChild(content);
        li.appendChild(details);
        ul.appendChild(li);
    });
}
let files = [];
versions.map((value, index) => {
    files.push(version_file[value]);
});
addVersions(versions, files);