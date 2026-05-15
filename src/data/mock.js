export const mockUser = {
  name: "Juan Dela Cruz",
  email: "juan@email.com",
  vehicle: {
    type: "Sedan",
    make: "Toyota",
    model: "Vios 2025",
    plateNumber: "ABC-1234",
    color: "Red"
  }
};

export const mockSession = {
  parkingCode: "ASDPGH-RL-1234",
  placeNumber: "MNS-2083",
  location: "Ezem Malls",
  address: "Cartida Fountain, Santa Cruz, Metro Manila",
  floor: "1st Floor",
  zone: "Zone 1",
  spot: "A3",
  startTime: "2025-09-15T09:00:00",
  endTime: null,
  status: "Ongoing",
  pricePerHour: 50
};

export const mockHistory = [
  { code: "ASDPGH-RL-1234", location: "Ezem Malls", address: "Cartida Fountain, Santa Cruz, Metro Manila", amount: 70.00, status: "Completed" },
  { code: "ASDPGH-RL-034", location: "Ezem Malls", address: "Cartida Fountain, Santa Cruz, Metro Manila", amount: 40.00, status: "Completed" },
  { code: "ASDCH-RL-1234", location: "Ezem Malls", address: "Cartida Fountain, Santa Cruz, Metro Manila", amount: 40.00, status: "Completed" },
];

export const parkingSlots = {
  "1st Floor": {
    "Zone 1": [
      ["A1", "A2", null, "A3", "A4"],
      ["A5", "A6", null, "A7", "A8"],
      ["A9", "A10", null, "A11", "A12"],
      ["A13", "A14", null, "A15", "A16"],
    ],
    "Zone 2": [
      ["B1", "B2", null, "B3", "B4"],
      ["B5", "B6", null, "B7", "B8"],
      ["B9", "B10", null, "B11", "B12"],
      ["B13", "B14", null, "B15", "B16"],
    ]
  },
  "2nd Floor": {
    "Zone 1": [
      ["C1", "C2", null, "C3", "C4"],
      ["C5", "C6", null, "C7", "C8"],
      ["C9", "C10", null, "C11", "C12"],
      ["C13", "C14", null, "C15", "C16"],
    ],
    "Zone 2": [
      ["D1", "D2", null, "D3", "D4"],
      ["D5", "D6", null, "D7", "D8"],
      ["D9", "D10", null, "D11", "D12"],
      ["D13", "D14", null, "D15", "D16"],
    ]
  },
  "3rd Floor": {
    "Zone 1": [
      ["E1", "E2", null, "E3", "E4"],
      ["E5", "E6", null, "E7", "E8"],
      ["E9", "E10", null, "E11", "E12"],
      ["E13", "E14", null, "E15", "E16"],
    ],
    "Zone 2": [
      ["F1", "F2", null, "F3", "F4"],
      ["F5", "F6", null, "F7", "F8"],
      ["F9", "F10", null, "F11", "F12"],
      ["F13", "F14", null, "F15", "F16"],
    ]
  }
};

export const mapCoords = {
  userLocation: [14.6042, 121.0122],
  destination: [14.6076, 121.0195],
};
