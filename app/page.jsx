import Image from "next/image";
import Stepper from "./components/Stepper";
import PersonalInfo from "./components/PersonalInfo";

export default function Home() {
  return (
    <div className="">
      <main className="">
        <Stepper />
        <PersonalInfo />
        <div className="px-2 py-4">
          <button className="" type="button">
            Go back
          </button>
          <button className="" type="button">
            Next Step
          </button>
        </div>
      </main>
    </div>
  );
}
