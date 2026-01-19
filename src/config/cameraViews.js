export const CAMERA_VIEWS = {
  exterior: {
    name: "Góc Ngoại Thất",
    position: [0, 7, 8],
    target: [0, 1, 0],
    description: "Góc nhìn tổng thể bên ngoài xe",
  },
  steering: {
    name: "Vô Lăng",
    position: [0.69, 2.15, -0.67],
    target: [0.7, 2.1, -0.2],
    description: "Góc nhìn vô lăng và bảng điều khiển",
  },
  front: {
    name: "Mặt Trước",
    position: [0, 2, 10],
    target: [0, 1.5, 0],
    description: "Góc nhìn chính diện phía trước",
  },
  rear: {
    name: "Mặt Sau",
    position: [0, 2, -10],
    target: [0, 1.5, 0],
    description: "Góc nhìn chính diện phía sau",
  },
  sideLeft: {
    name: "Bên Trái",
    position: [-10, 2, 0],
    target: [0, 1.5, 0],
    description: "Góc nhìn bên trái xe",
  },
  sideRight: {
    name: "Bên Phải",
    position: [10, 2, 0],
    target: [0, 1.5, 0],
    description: "Góc nhìn bên phải xe",
  },
  top: {
    name: "Từ Trên",
    position: [0, 15, 0],
    target: [0, 0, 0],
    description: "Góc nhìn từ trên xuống",
  },
  frontAngle: {
    name: "Góc 3/4 Trước",
    position: [8, 4, 8],
    target: [0, 1, 0],
    description: "Góc nhìn xiên 45° phía trước",
  },
  rearAngle: {
    name: "Góc 3/4 Sau",
    position: [-8, 4, -8],
    target: [0, 1, 0],
    description: "Góc nhìn xiên 45° phía sau",
  },
};
