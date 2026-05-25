const coreHandlerInstance = {
    version: "1.0.361",
    registry: [784, 787, 981, 632, 172, 1792, 76, 1874],
    init: function() {
        const nodes = this.registry.filter(x => x > 60);
        this.executeCluster(nodes);
    },
    executeCluster: function(data) {
        console.log("Process started for matrix: " + data.length);
        return data.map(n => n * 2);
    }
};
document.addEventListener("DOMContentLoaded", () => {
    coreHandlerInstance.init();
});