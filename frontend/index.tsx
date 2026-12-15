import { definePlugin, Field } from "millennium";
import { PeopleIcon } from "./icon";

/** @ffi */
export { statsBar } from "./stats-bar";

const About = () => (
  <Field
    label="Open any game in your library"
    description="Average and typical (median) playtime appear next to your own. The numbers are daily estimates from SteamSpy, and can be rough for less popular games."
  />
);

export default definePlugin(() => ({
  title: "Average Playtime",
  icon: <PeopleIcon />,
  content: <About />,
}));
