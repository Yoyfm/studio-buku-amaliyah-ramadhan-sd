import React from 'react';
import { BookConfig, BookPageDescriptor } from '../../types';
import { AssessmentPage } from './AssessmentPage';
import { BackCoverPage } from './BackCoverPage';
import { BiodataPage } from './BiodataPage';
import { ColoringPage } from './ColoringPage';
import { ComicPage } from './ComicPage';
import { DailyJournalPage } from './DailyJournalPage';
import { FrontCoverPage } from './FrontCoverPage';
import { MazePage } from './MazePage';
import { PaddingNotePage } from './PaddingNotePage';
import { PrayersPage } from './PrayersPage';
import { SermonNotesPage } from './SermonNotesPage';
import { TadarusPage } from './TadarusPage';
import { WordSearchPage } from './WordSearchPage';

interface PageRendererProps {
  page: BookPageDescriptor;
  config: BookConfig;
}

export const PageRenderer: React.FC<PageRendererProps> = React.memo(({ page, config }) => {
  switch (page.type) {
    case 'front-cover':
      return <FrontCoverPage config={config} studentName={page.studentName} />;

    case 'biodata':
      return (
        <BiodataPage
          config={config}
          pageNumber={page.pageNumber}
          studentName={page.studentName}
        />
      );

    case 'prayers':
      return (
        <PrayersPage
          config={config}
          pageNumber={page.pageNumber}
          items={page.items}
          partIndex={page.partIndex}
          totalParts={page.totalParts}
        />
      );

    case 'daily-journal':
      return (
        <DailyJournalPage
          config={config}
          pageNumber={page.pageNumber}
          days={page.days}
          density={page.density}
          gradePreset={page.gradePreset}
        />
      );

    case 'sermon-notes':
      return (
        <SermonNotesPage
          config={config}
          pageNumber={page.pageNumber}
          nights={page.nights}
          density={page.density}
          totalNights={page.totalNights}
        />
      );

    case 'tadarus':
      return (
        <TadarusPage
          config={config}
          pageNumber={page.pageNumber}
          pageIndex={page.pageIndex}
          gradePreset={page.gradePreset}
          showSurahChecklist={page.showSurahChecklist}
        />
      );

    case 'word-search':
      return (
        <WordSearchPage
          config={config}
          pageNumber={page.pageNumber}
          gradePreset={page.gradePreset}
          words={page.words}
          seed={page.seed}
        />
      );

    case 'maze':
      return (
        <MazePage
          config={config}
          pageNumber={page.pageNumber}
          difficulty={page.difficulty}
          seed={page.seed}
        />
      );

    case 'comic':
      return (
        <ComicPage config={config} pageNumber={page.pageNumber} prompt={page.prompt} />
      );

    case 'coloring':
      return <ColoringPage config={config} pageNumber={page.pageNumber} />;

    case 'assessment':
      return <AssessmentPage config={config} pageNumber={page.pageNumber} />;

    case 'padding-note':
      return (
        <PaddingNotePage
          config={config}
          pageNumber={page.pageNumber}
          noteIndex={page.noteIndex}
        />
      );

    case 'back-cover':
      return <BackCoverPage config={config} />;
  }
});

PageRenderer.displayName = 'PageRenderer';
