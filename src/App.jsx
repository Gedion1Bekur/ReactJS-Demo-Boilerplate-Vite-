import "./App.css"
import React from 'react'
import { StoryblokComponent, useStoryblok } from "@storyblok/react"

export default function App() {
  const story = useStoryblok("home", {
    version: "draft",
  });
  if (!story?.content) {
    // console.log(story.content)
    return <div>Loding  </div>;
  }
  // console.log("Story JSON:", JSON.stringify(story, null, 2));
// console.log(story.content)
  // console.log(`Heyy this is content ${story.content}`);
  // console.log(`Heyy this is content ${story}`);
  // console.log(story);

  return <StoryblokComponent blok={story.content} />;
}