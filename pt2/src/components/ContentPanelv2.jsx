import React, { useState } from 'react'

import { FcFolder, FcOpenedFolder } from 'react-icons/fc';
import { IoReturnUpBack } from "react-icons/io5";
import { LuFile, LuFileBox, LuFileImage, LuFileText } from 'react-icons/lu'

import HomePage from './HomePage';
import useKeysModel from "./Keychains/KeyLoader.jsx";
import { EightBallKey } from "./Keychains/EightBallKey.jsx";
import { BoardKey } from "./Keychains/BoardKey.jsx";
import { GoKey } from "./Keychains/GoKey.jsx";

const FOLDERS = {
  assets: {
    label: 'Assets',
    items: [
      {
        id: 'keychain',
        name: 'Keychain',
        Icon: LuFileBox,
        render: () => <HomePage />,
      },
      {
        id: 'keyboard-key',
        name: 'Keyboard Key',
        Icon: LuFileBox,
        render: ({ nodes, materials }) => (
          <BoardKey nodes={nodes} materials={materials} />
        ),
      },
    ],
  },
  projects: {
    label: 'Game Projects',
    items: [
      {
        id: 'pinball',
        name: 'Pinball',
        Icon: LuFile,
        render: () => <img src="" alt="Pinball screenshot" />,
      },
      {
        id: 'rpg',
        name: 'RPG',
        Icon: LuFile,
        render: () => <img src="" alt="RPG screenshot" />,
      },
    ],
  },
  about: {
    label: 'About',
    items: [
      {
        id: 'engine-picture',
        name: 'Engine Picture',
        Icon: LuFileImage,
        render: () => <img src="" alt="Engine" />,
      },
      {
        id: 'libraries',
        name: 'Libraries',
        Icon: LuFileText,
        render: () => <span>Mono, ImGui, Box2D, ...</span>,
      },
    ],
  },
}

function FolderIcon({ label, onOpen }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="flex flex-col m-2 h-20 justify-center items-center hover:bg-gray-300 focus-visible:bg-gray-300 outline-none"
    >
      <FcFolder className="text-6xl" />
      <span className="text-sm relative bottom-2">{label}</span>
    </button>
  )
}

function FileIcon({ item, onOpen }) {
  const { Icon, name } = item
  return (
    <button
      type="button"
      onClick={onOpen}
      className="text-xs text-black text-nowrap m-2 h-20 w-20 flex flex-col justify-center items-center hover:bg-gray-300 focus-visible:bg-gray-300 outline-none"
    >
      <Icon className="text-5xl font-light" />
      {name}
    </button>
  )
}

export default function ContentPanelv2({ onOpenItem }) {
  // One piece of state replaces open/open1/open2/open3.
  // null = root view, otherwise the key of the open folder.
  const [activeFolder, setActiveFolder] = useState(null)

  const { nodes, materials } = useKeysModel()

  const folder = activeFolder ? FOLDERS[activeFolder] : null

  return (
    <div className="Win-Border-Rev relative h-full flex flex-row bg-primary p-2 overflow-y-auto">
      {folder ? (
        <>
          <button
            type="button"
            aria-label="Back"
            onClick={() => setActiveFolder(null)}
            className="absolute top-2 left-2 hover:text-white text-3xl"
          >
            <IoReturnUpBack />
          </button>

          {/* left margin leaves room for the back button */}
          <div className="flex flex-row ml-10">
            {folder.items.map((item) => (
              <FileIcon
                key={item.id}
                item={item}
                // Parent decides what "opening" means (e.g. show it in a window).
                onOpen={() => onOpenItem?.(item.render({ nodes, materials }), item)}
              />
            ))}
          </div>
        </>
      ) : (
        Object.entries(FOLDERS).map(([key, { label }]) => (
          <FolderIcon key={key} label={label} onOpen={() => setActiveFolder(key)} />
        ))
      )}
    </div>
  )
}
