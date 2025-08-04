"use client";

type Props = {
  greetingObj: {
    _id: string;
    greeting: string;
  };
};
const DeleteGreeting = ({ greetingObj }: Props) => {
  const changeGreeting = () => {
    fetch("/api", {
      method: "DELETE",
    });
  };
  return (
    <div key={greetingObj._id.toString()}>
      <button onClick={changeGreeting} className="bg-red-400 px-3 py-2 rounded-2xl">Delete</button>
    </div>
  );
};
export default DeleteGreeting;
