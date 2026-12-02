import { css } from "lit";

export const albumDetailViewCSS = css`
    :host {
        display: block;
    }

    .artist-detailed-view {
        display: flex;
        flex-direction: column;
        gap: 12px;
    }

    .album-detailed-row {
        display: flex;
        gap: 20px;
        border-radius: 8px;
        padding: 16px;
        border: 1px solid var(--divider-color);
    }

    @media (max-width: 600px) {
        .album-detailed-row {
            flex-direction: column;
        }
    }

    .album-detailed-thumb-container {
        width: 120px;
        flex-shrink: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
    }

    .album-detailed-thumb-container kodi-item-thumbnail {
        width: 100px;
        height: 100px;
        margin-bottom: 8px;
    }

    .album-detailed-title {
        font-weight: 600;
        font-size: 0.9rem;
        color: var(--primary-text-color);
        line-height: 1.2;
    }

    .album-detailed-year {
        font-size: 0.8rem;
        color: var(--secondary-text-color);
        margin-top: 2px;
    }

    .album-detailed-songs-list {
        flex-grow: 1;
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
    }

    .album-song-item {
        display: flex;
        align-items: center;
        padding: 3px 5px;
        border-radius: 4px;
        border-bottom: 1px solid var(--divider-color);
    }

    .song-index {
        color: var(--secondary-text-color);
        margin-right: 8px;
        width: 20px;
        font-size: 0.85rem;
    }

    .song-title {
        flex-grow: 1;
        color: var(--primary-text-color);
        font-size: 0.9rem;
        white-space: normal;
        overflow: hidden;
        text-overflow: ellipsis;
        transition: color 0.2s ease;
    }

    .album-song-item:hover .song-title {
        color: var(--accent-color, var(--primary-color));
    }

    .song-duration {
        color: var(--secondary-text-color);
        font-size: 0.8rem;
        margin-right: 12px;
        font-family: monospace;
    }

    .song-actions {
        display: flex;
        gap: 4px;
    }

    .song-actions ha-icon {
        --mdc-icon-size: 20px;
        padding: 4px;
        cursor: pointer;
    }

    .no-songs-msg {
        color: var(--secondary-text-color);
        font-style: italic;
        padding: 12px;
        font-size: 0.85rem;
    }
`;
