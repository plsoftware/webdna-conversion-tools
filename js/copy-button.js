// copy button
function setupCopyButton($button, textSelector) {
  let timeoutId = null;

  $button.click(function () {
    if (!navigator.clipboard) {
      console.error("Clipboard API not available");
      return;
    }

    var copyText = "";

    if (textSelector) {
      // If textSelector is provided, use original logic
      var siblingText = $button.siblings(textSelector).text().trim();

      if (siblingText) {
        copyText = siblingText;
      } else {
        var inputVal = $button.closest(".form").find(textSelector).val();
        copyText = inputVal ? inputVal.trim() : "";
      }
    } else {
      // No textSelector: get parent's text excluding the button itself
      copyText = $button
        .parent()
        .clone()
        .children()
        .remove()
        .end()
        .text()
        .trim();
    }

    if (!copyText) {
      console.error("No text found to copy");
      return;
    }

    navigator.clipboard
      .writeText(copyText)
      .then(function () {
        if (timeoutId) clearTimeout(timeoutId);
        $button.html("copied");
        timeoutId = setTimeout(function () {
          $button.html("copy");
        }, 2000);
      })
      .catch(function (err) {
        console.error("Unable to copy text", err);
      });
  });
}

$(document).ready(function () {
  setupCopyButton($(".copy")); // No selector = copy parent's text
  setupCopyButton($(".copyinput"), ".copy-this"); // Specific selector
});
