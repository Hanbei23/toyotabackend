import { createContext, useContext, useState } from "react";

const QueueContext = createContext();

export const QueueProvider = ({ children }) => {
  const [queues, setQueues] = useState([
    {
      id: 1,
      name: "Deifanneo",
      phone: "091234567890",
      plate: "B 1234 ABC",
      status: "Sudah Diambil",
    },
    {
      id: 2,
      name: "Pandu Arga",
      phone: "089876543321",
      plate: "B 4321 ABC",
      status: "Selesai",
    },
    {
      id: 3,
      name: "Rafli Firmansyah",
      phone: "081234567890",
      plate: "B 2143 ABC",
      status: "Menunggu",
    },
  ]);

  return (
    <QueueContext.Provider value={{ queues, setQueues }}>
      {children}
    </QueueContext.Provider>
  );
};

export const useQueues = () => useContext(QueueContext);
