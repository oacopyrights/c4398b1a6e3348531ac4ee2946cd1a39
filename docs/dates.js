// Description: Expand only complete, valid date field values. Preserve omitted sections.
function fun_34de8821_date(var_34de8821_field_obj) {
    // Reject unrelated labels and inline markup.
    if (/^(DATE |Date )[^:]+:$/u.test(var_34de8821_field_obj.firstElementChild.textContent) === false) { return; }
    var var_34de8821_value_obj = var_34de8821_field_obj.lastElementChild;
    if (var_34de8821_value_obj.childElementCount !== 0) { return; }
    // Read ordered sections without a timezone-dependent Date conversion.
    var var_34de8821_parts_arr = var_34de8821_value_obj.textContent.trim().match(/^(?:Y([0-9]+))?(?:M([0-9]{1,2}))?(?:D([0-9]{1,2}))?$/);
    if (var_34de8821_parts_arr === null || var_34de8821_parts_arr[0] === "") { return; }
    var var_34de8821_year_num = Number(var_34de8821_parts_arr[1]);
    var var_34de8821_month_num = Number(var_34de8821_parts_arr[2]);
    var var_34de8821_day_num = Number(var_34de8821_parts_arr[3]);
    // A missing year allows February 29.
    var var_34de8821_leap_boo = var_34de8821_parts_arr[1] === undefined ||
        (var_34de8821_year_num % 4 === 0 && (var_34de8821_year_num % 100 !== 0 || var_34de8821_year_num % 400 === 0));
    var var_34de8821_limits_arr = [0,31,28,31,30,31,30,31,31,30,31,30,31];
    if (var_34de8821_leap_boo === true) { var_34de8821_limits_arr[2] = 29; }
    var var_34de8821_months_arr = ["","January","February","March","April","May","June","July","August","September","October","November","December"];
    var var_34de8821_text_arr = [];
    var var_34de8821_limit_num = 31;
    // Validate before appending anything to the page.
    if (var_34de8821_parts_arr[2] !== undefined) {
        if (var_34de8821_month_num < 1 || var_34de8821_month_num > 12) { return; }
        var_34de8821_limit_num = var_34de8821_limits_arr[var_34de8821_month_num];
        var_34de8821_text_arr.push(var_34de8821_months_arr[var_34de8821_month_num]);
    }
    if (var_34de8821_parts_arr[3] !== undefined) {
        if (var_34de8821_day_num < 1 || var_34de8821_day_num > var_34de8821_limit_num) { return; }
        if (var_34de8821_parts_arr[2] === undefined) { var_34de8821_text_arr.push("Day"); }
        var_34de8821_text_arr.push(String(var_34de8821_day_num));
    }
    if (var_34de8821_parts_arr[1] !== undefined) {
        if (Number.isSafeInteger(var_34de8821_year_num) === false || var_34de8821_year_num < 1) { return; }
        if (var_34de8821_parts_arr[3] !== undefined) { var_34de8821_text_arr.push(","); }
        var_34de8821_text_arr.push(String(var_34de8821_year_num));
    }
    // Keep the original notation in front.
    var_34de8821_value_obj.append(" (" + var_34de8821_text_arr.join(" ").replace(" ,", ",") + ")");
}
