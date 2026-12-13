import { Button, Link, Text, Tooltip, makeStyles, mergeClasses, tokens } from '@fluentui/react-components';
import { WeatherMoonFilled, WeatherSunnyFilled } from '@fluentui/react-icons';
import React, { type HTMLAttributes, use } from 'react';
import { OutPortal } from 'react-reverse-portal';
import { AboutDialog } from './AboutDialog';
import { ExternalLink } from './ExternalLink';
import { DataTransferDialog } from './file/DataTransferDialog';
import { HelpContext } from './HelpContext';
import { PANEL_WIDTH } from './panel/PanelStyles';
import { type FileSource, useScene } from './SceneProvider';
import { DarkModeContext } from './ThemeContext';
import { ToolbarContext } from './ToolbarContext';
import { useIsDirty } from './useIsDirty';
import { removeFileExtension } from './util';

const GAP = tokens.spacingHorizontalL;
const HEADER_HEIGHT = '48px';

const useStyles = makeStyles({
    root: {
        display: 'flex',
        flexFlow: 'row',
        alignItems: 'center',
        columnGap: GAP,
        minHeight: HEADER_HEIGHT,
        paddingInlineEnd: '30px',
    },
    title: {
        display: 'flex',
        alignItems: 'baseline',
        boxSizing: 'border-box',
        paddingLeft: tokens.spacingHorizontalM,
        gap: GAP,
        width: `calc(${PANEL_WIDTH}px - ${GAP})`,
        textDecoration: 'none',
    },
    source: {
        display: 'inline-flex',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
    },
    filename: {
        color: tokens.colorNeutralForeground3,
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
    },
    dirty: {
        paddingInlineStart: tokens.spacingHorizontalXS,
    },
    commandBar: {
        flexGrow: 1,
    },
    link: {
        color: tokens.colorNeutralForeground2,
    },
    toggleLabel: {
        color: tokens.colorNeutralForeground2,
        fontWeight: 500,
    },
    themeButton: {
        minWidth: '130px',
    },
});

export const SiteHeader: React.FC<HTMLAttributes<HTMLElement>> = ({ className, ...props }) => {
    const classes = useStyles();
    const toolbarNode = use(ToolbarContext);
    const [, setHelpOpen] = use(HelpContext);
    const [darkMode, setDarkMode] = use(DarkModeContext);

    return (
        <header className={mergeClasses(classes.root, className)} {...props}>
            <TitleArea className={classes.title} />
            <div className={classes.commandBar}>
                <OutPortal node={toolbarNode} />
            </div>

            <DataTransferDialog />
            <Link onClick={() => setHelpOpen(true)} className={classes.link}>
                Help
            </Link>
            <AboutDialog className={classes.link} />
            <ExternalLink className={classes.link} href="https://github.com/joelspadin/xivplan" noIcon>
                GitHub
            </ExternalLink>
            <div>
                <Button
                    appearance="subtle"
                    className={classes.themeButton}
                    icon={darkMode ? <WeatherMoonFilled /> : <WeatherSunnyFilled />}
                    onClick={() => setDarkMode(!darkMode)}
                >
                    {darkMode ? 'Dark theme' : 'Light theme'}
                </Button>
            </div>
        </header>
    );
};

interface TitleAreaProps {
    className?: string;
}

const TitleArea: React.FC<TitleAreaProps> = ({ className }) => {
    const { source } = useScene();

    const titleSize = source ? 400 : 500;

    return (
        <div className={className}>
            <Text size={titleSize} weight="semibold">
                XIVPlan
            </Text>
            {source && <SourceIndicator source={source} />}
        </div>
    );
};

interface SourceIndicatorProps {
    source: FileSource;
}

const SourceIndicator: React.FC<SourceIndicatorProps> = ({ source }) => {
    const classes = useStyles();
    const isDirty = useIsDirty();

    const tooltip = isDirty ? `${source.name} (unsaved changes)` : source.name;

    return (
        <Tooltip content={tooltip} relationship="description">
            <span className={classes.source}>
                <Text className={classes.filename}>{removeFileExtension(source.name)}</Text>
                {isDirty && <Text className={classes.dirty}>●</Text>}
            </span>
        </Tooltip>
    );
};
