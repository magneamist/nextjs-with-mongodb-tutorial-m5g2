export const dynamic = 'force-dynamic'

import DeleteGreeting from "../components/deleteGreeting";
import EditGreeting from "../components/editGreeting";
//since we are using TypeScript we need to declare our type first
type Greeting = {
  greeting: string;
  _id: string;
};
export default async function Back() {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
  const response = await fetch(`${baseUrl}/api`);
  const greetings: Greeting[] = await response.json();
  return (
    <div className="flex flex-col gap-6">
      {greetings.map((greetingObj) => (
        <div key={greetingObj._id.toString()} className="flex gap-3">
          <EditGreeting greetingObj={greetingObj} />
          <DeleteGreeting greetingObj={greetingObj} />
        </div>
      ))}
    </div>
  );
}
