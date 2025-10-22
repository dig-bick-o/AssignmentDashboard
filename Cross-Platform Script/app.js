const VehicleFactory = (function() {
  function createVehicle() {
    let engineOn = false;
    let speed = 0;
    let fuel = 100;

    return {
      start() {
        if (!engineOn) {
          engineOn = true;
          return "Engine started.";
        }
        return "Engine is already on.";
      },
      stop() {
        if (engineOn) {
          engineOn = false;
          speed = 0;
          return "Engine stopped.";
        }
        return "Engine is already off.";
      },
      accelerate() {
        if (engineOn && fuel > 0) {
          speed += 10;
          fuel = Math.max(fuel - 5, 0);
          return `Accelerated to ${speed} km/h.`;
        }
        if (!engineOn) return "Start the engine first.";
        if (fuel <= 0) return "Out of fuel!";
      },
      refuel() {
        if (fuel < 100) {
          fuel = 100;
          return "Vehicle refueled to 100%.";
        }
        return "Fuel is already full.";
      },
      getStatus() {
        return { engineOn, speed, fuel };
      }
    };
  }
  return { createVehicle };
})();

const DashboardObserver = (function() {
  function update(vehicle) {
    const status = vehicle.getStatus();
    document.getElementById("engine").textContent = status.engineOn ? "ON" : "OFF";
    document.getElementById("speed").textContent = `${status.speed} km/h`;
    document.getElementById("fuel").textContent = `${status.fuel}%`;

    document.getElementById("engine").style.color = status.engineOn ? "#00ff88" : "#ff3b3b";
    document.getElementById("fuel").style.color = status.fuel <= 20 ? "#ff3b3b" : "#00ff88";
  }
  return { update };
})();

const AppController = (function(VehicleFactory, DashboardObserver) {
  const vehicle = VehicleFactory.createVehicle();

  function init() {
    document.getElementById("startBtn").addEventListener("click", () => {
      alert(vehicle.start());
      DashboardObserver.update(vehicle);
    });

    document.getElementById("stopBtn").addEventListener("click", () => {
      alert(vehicle.stop());
      DashboardObserver.update(vehicle);
    });

    document.getElementById("accelerateBtn").addEventListener("click", () => {
      alert(vehicle.accelerate());
      DashboardObserver.update(vehicle);
    });

    document.getElementById("refuelBtn").addEventListener("click", () => {
      alert(vehicle.refuel());
      DashboardObserver.update(vehicle);
    });

    DashboardObserver.update(vehicle);
  }

  return { init };
})(VehicleFactory, DashboardObserver);

document.addEventListener("DOMContentLoaded", AppController.init);
