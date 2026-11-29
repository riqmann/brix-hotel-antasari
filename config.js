window.BRIX_CFG = {
  model: 'brix_nowasm.glb',
  originY: 0.0,
  front: [0.35, 0.25, 1.0],
  levels: [
    { name: 'Ground',  y: 0.0,  plan: 'ground', code: 'AR-01-101' },
    { name: 'Lt. 1',   y: 3.5,  plan: 'lt1',    code: 'AR-01-102' },
    { name: 'Lt. 2',   y: 7.0,  plan: 'lt2',    code: 'AR-01-103' },
    { name: 'Lt. 3',   y: 10.5, plan: 'lt2',    code: 'AR-01-104' },
    { name: 'Lt. 5',   y: 14.0, plan: 'lt2',    code: 'AR-01-105' },
    { name: 'Lt. 6',   y: 17.5, plan: 'lt6',    code: 'AR-01-106' },
    { name: 'Rooftop', y: 21.5, plan: 'lt6',    code: 'AR-01-107' },
  ],
  views: [
    { name: 'Drop-Off',         ffl: 'FFL -0.35', render: 'exterior',   plan: 'ground', eye: [4.2, 1.65, -1.5],  target: [4.2, 2.2, -12.0],  fov: 54 },
    { name: 'Lobby',            ffl: 'FFL +0.00', render: 'lobby',      plan: 'ground', eye: [6.8, 1.65, -9.8],  target: [6.8, 1.55, -16.5], fov: 58 },
    { name: 'Commercial',       ffl: 'FFL -0.02', render: 'commercial', plan: 'ground', eye: [6.5, 1.65, -6.5],  target: [6.5, 1.6, -11.5],  fov: 58 },
    { name: 'Office (Lt. 1)',   ffl: 'FFL +3.50', render: 'office',     plan: 'lt1',    eye: [4.2, 5.15, -15.5], target: [4.2, 5.0, -20.5],  fov: 58 },
    { name: 'Standard (Lt. 2)', ffl: 'FFL +7.00', render: 'standard',   plan: 'lt2',    eye: [4.2, 8.65, -13.2], target: [4.2, 8.5, -9.0],   fov: 60 },
    { name: 'Deluxe (Lt. 6)',   ffl: 'FFL +17.5', render: 'deluxe',     plan: 'lt6',    eye: [2.1, 19.15, -13.0],target: [2.1, 19.0, -9.2],  fov: 60 },
    { name: 'Suite (Lt. 6)',    ffl: 'FFL +17.5', render: 'suite',      plan: 'lt6',    eye: [4.4, 19.15, -16.5],target: [2.0, 19.0, -19.2], fov: 60 },
    { name: 'Rooftop',          ffl: 'FFL +21.5', render: 'exterior',   plan: 'lt6',    eye: [4.2, 23.1, -11.5], target: [4.2, 22.8, -18.5], fov: 54 },
  ],
};
