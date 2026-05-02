import React from 'react';
import { registerRoot, Composition } from 'remotion';
import { FaunaVideoComposition } from './FaunaVideo';

const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="FaunaVideo"
        component={FaunaVideoComposition}
        durationInFrames={450} // 15s default · sobrescrito em runtime
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          post: {
            type: 'video' as const,
            format: 'story' as const,
            title: 'Fauna · preview',
            durationSeconds: 15,
          },
        }}
      />
    </>
  );
};

registerRoot(RemotionRoot);
