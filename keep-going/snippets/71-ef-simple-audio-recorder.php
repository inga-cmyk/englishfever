add_action('wp_head', function () {
	if (is_admin()) return; ?>
<style id="ef-simple-recorder">
.ef-rec .top-audiobar .combineaudio,
.ef-rec .top-audiobar .resetbtn,
.ef-rec .top-audiobar .zoom-in,
.ef-rec .top-audiobar .zoom-out,
.ef-rec .bottom-audiobar,
.ef-rec .ae-form-body .a_form-group:has(#description),
.ef-rec .ae-form-body .a_form-group:not(:has(#title)):not(:has(#senddata)) { display: none !important; }
</style>
<?php }, 99);
