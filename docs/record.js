// Description: Provide a value-only copy control for a filename or a direct web link.
function fun_5310db37_field(var_5310db37_item_obj) {
    // Checksum algorithms take precedence even if a name resembles another label.
    if (var_5310db37_item_obj.firstElementChild !== null && var_5310db37_item_obj.firstElementChild.className === "checksum") { return; }
    var var_5310db37_parts_arr = decodeURIComponent(var_5310db37_item_obj.dataset.original).match(/^(FILENAME|Filename|DIRECT LINK|Direct Link):[ \t]+(.+)$/);
    if (var_5310db37_parts_arr === null) { return; }
    var var_5310db37_text_str = var_5310db37_parts_arr[2].trim();
    if (var_5310db37_text_str === "") { return; }
    var var_5310db37_value_obj;
    var var_5310db37_name_str = var_5310db37_parts_arr[1].toLowerCase();
    if (var_5310db37_name_str === "filename") {
        // File names are literal, including punctuation that resembles RML.
        var_5310db37_value_obj = document.createElement("code");
        var_5310db37_value_obj.textContent = var_5310db37_text_str;
    } else {
        // Retain the RML caption while copying the original address, including query and fragment.
        var var_5310db37_link_arr = var_5310db37_text_str.match(/^\{([^}]+)\} ?\((.+)\)$/);
        var var_5310db37_caption_str = var_5310db37_text_str;
        if (var_5310db37_link_arr !== null) {
            var_5310db37_caption_str = var_5310db37_link_arr[1];
            var_5310db37_text_str = var_5310db37_link_arr[2].trim();
        }
        // Leave unsupported schemes and malformed addresses as ordinary content.
        if (/^(?:https?:\/\/|\.{1,2}\/)\S+$/i.test(var_5310db37_text_str) === false) { return; }
        try { new URL(var_5310db37_text_str, document.baseURI); } catch (var_5310db37_error_obj) { return; }
        var_5310db37_value_obj = document.createElement("a");
        var_5310db37_value_obj.href = var_5310db37_text_str;
        var_5310db37_value_obj.target = "_blank";
        var_5310db37_value_obj.rel = "noopener noreferrer";
        var_5310db37_value_obj.textContent = var_5310db37_caption_str;
    }
    // Preserve list markers and any child lists.
    var var_5310db37_children_arr = var_5310db37_item_obj.querySelectorAll(":scope > ul,:scope > ol");
    var var_5310db37_row_obj = document.createElement("div");
    var_5310db37_row_obj.className = "copy_field";
    var var_5310db37_label_obj = document.createElement("span");
    var_5310db37_label_obj.className = "rml_label_name";
    var_5310db37_label_obj.textContent = var_5310db37_parts_arr[1] + ":";
    var_5310db37_row_obj.append(var_5310db37_label_obj, var_5310db37_value_obj, fun_2e714c89_copy(var_5310db37_value_obj, var_5310db37_text_str, var_5310db37_name_str));
    var_5310db37_item_obj.replaceChildren(var_5310db37_row_obj);
    var_5310db37_children_arr.forEach(function (var_5310db37_child_obj) { var_5310db37_item_obj.append(var_5310db37_child_obj); });
}

// Description: Attach a download to this record's own RML source, independent of its displayed text.
function fun_5310db37_download(var_5310db37_record_obj, var_5310db37_source_str, var_5310db37_number_num) {
    // Use the visible heading as the filename. Reserve numbering for untitled records.
    var var_5310db37_title_str = "";
    if (var_5310db37_record_obj.firstElementChild.tagName === "H2") {
        var_5310db37_title_str = var_5310db37_record_obj.firstElementChild.textContent.replace(/[\\/:*?"<>|\x00-\x1f]/g, "_").trim();
    }
    var var_5310db37_file_str = "Record-" + var_5310db37_number_num;
    if (var_5310db37_title_str !== "") { var_5310db37_file_str = var_5310db37_title_str; }
    var var_5310db37_button_obj = document.createElement("button");
    var_5310db37_button_obj.type = "button";
    var_5310db37_button_obj.className = "record_download";
    var_5310db37_button_obj.textContent = "Download";
    var_5310db37_button_obj.title = var_5310db37_file_str + ".rml";
    var_5310db37_button_obj.addEventListener("click", function () {
        // Create the temporary URL on demand and release it after the browser starts saving.
        var var_5310db37_blob_obj = new Blob([var_5310db37_source_str], {type: "text/plain;charset=utf-8"});
        var var_5310db37_anchor_obj = document.createElement("a");
        var_5310db37_anchor_obj.download = var_5310db37_file_str + ".rml";
        var_5310db37_anchor_obj.href = URL.createObjectURL(var_5310db37_blob_obj);
        document.body.append(var_5310db37_anchor_obj);
        var_5310db37_anchor_obj.click();
        var_5310db37_anchor_obj.remove();
        window.setTimeout(function () { URL.revokeObjectURL(var_5310db37_anchor_obj.href); }, 30000);
    });
    var_5310db37_record_obj.append(var_5310db37_button_obj);
}
