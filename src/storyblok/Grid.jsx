import { StoryblokComponent } from '@storyblok/react';

export default function Grid({ blok }) {
  return (

    <div className="grid grid-wapper">
      {blok.columns.map((nestedBlok) => (
        <StoryblokComponent blok={nestedBlok} key={nestedBlok._uid} />
      ))}
    </div>
  );
}