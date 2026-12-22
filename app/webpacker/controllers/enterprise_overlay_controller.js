import { Controller } from "stimulus";

// Opens the overlay about an enterprise, like a producer named on a product page.
//
// The page layout's container fetches and shows it, see enterprise_overlay_container_controller.js.
export default class extends Controller {
  static values = { url: String };

  open(event) {
    event.preventDefault();
    window.dispatchEvent(
      new CustomEvent("enterprise-overlay:open", { detail: { url: this.urlValue } }),
    );
  }
}
