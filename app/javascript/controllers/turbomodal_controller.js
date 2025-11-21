import { Controller } from "@hotwired/stimulus"

// Connects to data-controller="turbomodal"
export default class extends Controller {
  connect() {
    console.log("hellos from turbomodal");
    
  }

  submitEnd(e) {
    if(e.detail.success) {
      this.hideModal()
    }
    
  }

  hideModal() {
    this.element.remove()
  }
}
