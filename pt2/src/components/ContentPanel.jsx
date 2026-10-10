import "../App.css";
import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { FcFolder, FcOpenedFolder } from 'react-icons/fc';

const contentPanel = [
    {
        id: 0,
        parent: "Assets",
        child: [
            { name: "Keychain", info: "A 3D model of a keychain, used on previous portfolio.", tags: ["Blender", "3D Model"] },
            { name: "Keyboard Keychain", info: "Used to represent all the game projects made so far.", tags: ["Blender", "3D Model"] },
            { name: "Go Stone Keychain", info: "Used to represent a Alpha-Go AI Engine project I worked on.", tags: ["Blender", "3D Model"] },
        ],
    },
    {
        id: 1,
        parent: "Game Projects",
        child: [
            { name: "Pinball", info: "WIP.", tags: [] },
            { name: "RPG", info: "WIP.", tags: [] },
        ],
    },
    {
        id: 2,
        parent: "About",
        child: [
            { name: "Pictures", info: "", tags: [] },
            { name: "Libraries", info: "", tags: [] },
        ],
    },
];

let nextWindowId = 0;

function Popup({ item, zIndex, onClose, onFocus }) {
    const [pos, setPos] = useState(() => ({
        x: window.innerWidth / 2 - 160 + (nextWindowId % 6) * 24,
        y: window.innerHeight / 2 - 100 + (nextWindowId % 6) * 24,
    }));
    const dragRef = useRef({ dragging: false, offsetX: 0, offsetY: 0 });

    const onMouseDown = (e) => {
        onFocus();
        dragRef.current.dragging = true;
        dragRef.current.offsetX = e.clientX - pos.x;
        dragRef.current.offsetY = e.clientY - pos.y;
    };

    useEffect(() => {
        const onMouseMove = (e) => {
            if (!dragRef.current.dragging) return;
            setPos({
                x: e.clientX - dragRef.current.offsetX,
                y: e.clientY - dragRef.current.offsetY,
            });
        };
        const onMouseUp = () => {
            dragRef.current.dragging = false;
        };

        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mouseup', onMouseUp);
        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mouseup', onMouseUp);
        };
    }, []);

    return createPortal(
        <div
            onMouseDown={onFocus}
            className='Win-Border font-display fixed w-80 bg-[#C1C1C1] border-2 border-primary shadow-2xl overflow-hidden select-none'
            style={{ left: pos.x, top: pos.y, zIndex }}
        >
            <div
                onMouseDown={onMouseDown}
                className='flex items-center justify-between bg-secondary px-2 h-8 cursor-move'
            >
                <span className='text-sm font-medium text-white'>{item.name}</span>
                <button
                    onMouseDown={(e) => e.stopPropagation()}
                    onClick={onClose}
                    className='Win-Border w-6 h-6 flex items-center justify-center text-xs font-bold hover:bg-gray-500 bg-[#C1C1C1]'
                >
                    ✕
                </button>
            </div>

            <div className='p-4 flex flex-col gap-3'>
                <p className='text-sm'>{item.info}</p>
                {item.tags?.length > 0 && (
                    <div className='flex flex-wrap gap-1'>
                        {item.tags.map(tag => (
                            <span key={tag} className='text-xs bg-primary px-2 py-0.5 rounded'>
                                {tag}
                            </span>
                        ))}
                    </div>
                )}
            </div>
        </div>,
        document.body
    );
}

export default function ContentPanel() {
    const [openIds, setOpenIds] = useState(new Set());
    const [windows, setWindows] = useState([]);
    const topZRef = useRef(1000); // start high so popups sit above app chrome by default

    const toggleFolder = (id) => {
        setOpenIds(prev => {
            const next = new Set(prev);
            next.has(id) ? next.delete(id) : next.add(id);
            return next;
        });
    };

    const openChild = (childItem) => {
        const winId = nextWindowId++;
        topZRef.current += 1;
        setWindows(prev => [...prev, { winId, item: childItem, z: topZRef.current }]);
    };

    const closeWindow = (winId) => {
        setWindows(prev => prev.filter(w => w.winId !== winId));
    };

    const focusWindow = (winId) => {
        topZRef.current += 1;
        const z = topZRef.current;
        setWindows(prev => prev.map(w => (w.winId === winId ? { ...w, z } : w)));
    };

    return (
        <div className='Win-Border-Rev flex-1 bg-primary p-2 overflow-y-auto'>
            {contentPanel.map((item) => {
                const isOpen = openIds.has(item.id);
                return (
                    <div key={item.id} className='mb-1'>
                        <button
                            onClick={() => toggleFolder(item.id)}
                            className='flex items-center gap-2 w-full p-1 rounded hover:bg-white/10 transition-colors'
                        >
                            {isOpen ? (
                                <FcOpenedFolder className='text-xl shrink-0'/>
                            ) : (
                                <FcFolder className='text-xl shrink-0'/>
                            )}
                            <span className=''>{item.parent}</span>
                        </button>

                        {isOpen && (
                            <div className='ml-6 flex flex-col gap-1 mt-1'>
                                {item.child.map((childItem) => (
                                    <div
                                        key={childItem.name}
                                        onClick={() => openChild(childItem)}
                                        className='text-xs px-2 py-1 rounded hover:bg-white/10 cursor-pointer'
                                    >
                                        {childItem.name}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                );
            })}

            {windows.map(w => (
                <Popup
                    key={w.winId}
                    item={w.item}
                    zIndex={w.z}
                    onClose={() => closeWindow(w.winId)}
                    onFocus={() => focusWindow(w.winId)}
                />
            ))}
        </div>
    );
}