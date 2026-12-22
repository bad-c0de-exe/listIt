import { renderItem } from "./groceries.js";

$(function () {
  // add onClick to open edit modal
  $("#edit-btn").on("click", openCreateModal);
});

function openCreateModal() {
  $("#modal-background").css("display", "flex"); // show modal
  // insert edit template into it
  let $template = $("#edit-template").contents().clone();
  $template.appendTo($("#modal"));
  $("#create-btn").on("click", createItem);
}

function createItem() {
  const $editInput = $("#edit-input");
  const onList = $("#add-to-list-checkbox").is(":checked");

  $.ajax({
    type: "POST",
    url: $editInput.attr("x-url"),
    data: {
      name: $editInput.val(),
      on_list: onList,
    },
    success: (item) => {
      $editInput.val("").focus();
      onList ? renderItem(item) : null;
    },
  });
}
