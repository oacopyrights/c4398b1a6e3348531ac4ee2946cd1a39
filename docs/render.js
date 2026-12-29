// Description: Preserve RML order and group top-level headings into copyright records.
function fun_f314aa79_render(var_f314aa79_markup_str) {
    // Parse before grouping so literal headings and labels stay inside their blocks.
    var var_f314aa79_template_obj = document.createElement("template");
    var_f314aa79_template_obj.innerHTML = RitcheyRmlParser.parse(var_f314aa79_markup_str);
    var var_f314aa79_container_obj = document.getElementById("holder_4");
    var var_f314aa79_record_obj = null;
    // Retain source lines so generated dates and controls never become part of an export.
    var var_f314aa79_lines_arr = var_f314aa79_markup_str.replace(/\r\n?/g, "\n").split("\n");
    var var_f314aa79_start_num = 0;
    var var_f314aa79_number_num = 0;
    // Snapshot the elements before moving them.
    var var_f314aa79_nodes_arr = [].slice.call(var_f314aa79_template_obj.content.firstElementChild.children);
    var_f314aa79_nodes_arr.forEach(function (var_f314aa79_node_obj) {
        // A heading is optional for a single record.
        if (var_f314aa79_record_obj === null || var_f314aa79_node_obj.tagName === "H2") {
            // Only headings emitted at the document level can close an existing record.
            if (var_f314aa79_record_obj !== null) {
                var var_f314aa79_end_num = Number(var_f314aa79_node_obj.dataset.line);
                fun_5310db37_download(var_f314aa79_record_obj, var_f314aa79_lines_arr.slice(var_f314aa79_start_num, var_f314aa79_end_num).join("\n") + "\n", var_f314aa79_number_num);
                var_f314aa79_start_num = var_f314aa79_end_num;
            } else if (var_f314aa79_node_obj.tagName === "H2") {
                var_f314aa79_start_num = Number(var_f314aa79_node_obj.dataset.line);
            }
            var_f314aa79_number_num += 1;
            var_f314aa79_record_obj = document.createElement("article");
            var_f314aa79_record_obj.className = "copyright_record";
            var_f314aa79_container_obj.append(var_f314aa79_record_obj);
        }
        // Only enhance the list immediately following a checksum label.
        if (var_f314aa79_node_obj.matches(".rml_item_label") === true &&
            var_f314aa79_node_obj.textContent === "CHECKSUMS:") {
            fun_2e714c89_list(var_f314aa79_node_obj.nextElementSibling);
        }
        // Limit date recognition to labelled fields in the record.
        if (var_f314aa79_node_obj.matches(".rml_label_value") === true) {
            fun_34de8821_date(var_f314aa79_node_obj);
        }
        var_f314aa79_record_obj.append(var_f314aa79_node_obj);
    });
    // Finish the last record, including a single record without a heading.
    if (var_f314aa79_record_obj !== null) {
        fun_5310db37_download(var_f314aa79_record_obj, var_f314aa79_lines_arr.slice(var_f314aa79_start_num).join("\n"), var_f314aa79_number_num);
    }
    // Enhance ordinary fields and list items after checksum processing.
    var_f314aa79_container_obj.querySelectorAll("[data-original]").forEach(function (var_f314aa79_item_obj) {
        fun_5310db37_field(var_f314aa79_item_obj);
        var_f314aa79_item_obj.removeAttribute("data-original");
    });
}
