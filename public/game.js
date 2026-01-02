AFRAME.registerComponent("shooter", {
  init() {
    const shoot = () => {
      const raycaster = this.el.components.raycaster;
      if (!raycaster || !raycaster.intersections.length) {
        console.log("NO HIT");
        return;
      }

      const hitEl = raycaster.intersections[0].object.el;
      hitEl.emit("hit");
    };

    // VR Controller
    this.el.addEventListener("triggerdown", shoot);

    // Desktop testing
    window.addEventListener("click", shoot);
  },
});

AFRAME.registerComponent("hittable", {
  init() {
    this.el.addEventListener("hit", () => {
      this.el.setAttribute("color", "yellow");
      this.el.setAttribute("scale", "0.1 0.1 0.1");

      console.log("🎯 ENEMY HIT!");
    });
  },
});
