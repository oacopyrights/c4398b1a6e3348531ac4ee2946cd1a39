// Description: Select the exact value for manual copying if the clipboard is unavailable.
function fun_2e714c89_select(var_2e714c89_code_obj, var_2e714c89_button_obj) {
    var var_2e714c89_range_obj = document.createRange();
    var_2e714c89_range_obj.selectNodeContents(var_2e714c89_code_obj);
    var var_2e714c89_selection_obj = window.getSelection();
    var_2e714c89_selection_obj.removeAllRanges();
    var_2e714c89_selection_obj.addRange(var_2e714c89_range_obj);
    // Try the older browser command on local or non-HTTPS installations.
    var_2e714c89_button_obj.textContent = "Selected";
    try {
        if (document.execCommand("copy") === true) { var_2e714c89_button_obj.textContent = "Copied"; }
    } catch (var_2e714c89_error_obj) {
        // The selected value can still be copied through the browser menu.
    }
}

// Description: Turn labelled items in one checksum list into individual copy controls.
function fun_2e714c89_list(var_2e714c89_list_obj) {
    if (var_2e714c89_list_obj === null || var_2e714c89_list_obj.matches("ul,ol") === false) { return; }
    var_2e714c89_list_obj.querySelectorAll(":scope > li[data-original]").forEach(function (var_2e714c89_item_obj) {
        // Read the original text so RML punctuation cannot alter a checksum.
        var var_2e714c89_pair_arr = decodeURIComponent(var_2e714c89_item_obj.dataset.original).trim().match(/^([^:]+):[ \t]+(.+)$/);
        if (var_2e714c89_pair_arr === null) { return; }
        // Preserve nested lists and replace only the item's own content.
        var var_2e714c89_nested_arr = var_2e714c89_item_obj.querySelectorAll(":scope > ul,:scope > ol");
        var var_2e714c89_row_obj = document.createElement("div");
        var_2e714c89_row_obj.className = "checksum";
        var var_2e714c89_label_obj = document.createElement("span");
        var_2e714c89_label_obj.className = "rml_label_name";
        var_2e714c89_label_obj.textContent = var_2e714c89_pair_arr[1] + ":";
        var var_2e714c89_code_obj = document.createElement("code");
        var_2e714c89_code_obj.textContent = var_2e714c89_pair_arr[2];
        // Keep the algorithm in the accessible name and out of the clipboard.
        var var_2e714c89_button_obj = fun_2e714c89_copy(var_2e714c89_code_obj, var_2e714c89_code_obj.textContent, var_2e714c89_pair_arr[1] + " checksum");
        var_2e714c89_row_obj.append(var_2e714c89_label_obj, var_2e714c89_code_obj, var_2e714c89_button_obj);
        var_2e714c89_item_obj.replaceChildren(var_2e714c89_row_obj);
        var_2e714c89_nested_arr.forEach(function (var_2e714c89_child_obj) { var_2e714c89_item_obj.append(var_2e714c89_child_obj); });
    });
}

// Description: Share copy feedback across checksums, filenames and direct links.
function fun_2e714c89_copy(var_2e714c89_code_obj, var_2e714c89_text_str, var_2e714c89_name_str) {
    var var_2e714c89_button_obj = document.createElement("button");
    var_2e714c89_button_obj.type = "button";
    var_2e714c89_button_obj.textContent = "Copy";
    var_2e714c89_button_obj.setAttribute("aria-label", "Copy " + var_2e714c89_name_str);
    var var_2e714c89_timer_num = 0;
    var_2e714c89_button_obj.addEventListener("click", async function () {
        window.clearTimeout(var_2e714c89_timer_num);
        try {
            await navigator.clipboard.writeText(var_2e714c89_text_str);
            var_2e714c89_button_obj.textContent = "Copied";
        } catch (var_2e714c89_error_obj) {
            // A named link displays a caption. Select its address separately for manual copying.
            if (var_2e714c89_code_obj.textContent !== var_2e714c89_text_str) {
                window.prompt("Copy the direct link", var_2e714c89_text_str);
                return;
            }
            fun_2e714c89_select(var_2e714c89_code_obj, var_2e714c89_button_obj);
        }
        // Restore the control after showing feedback.
        var_2e714c89_timer_num = window.setTimeout(function () {
            var_2e714c89_button_obj.textContent = "Copy";
        }, 2000);
    });
    return var_2e714c89_button_obj;
}
