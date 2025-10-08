import React, { useEffect, useState, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Home() {
  const location = useLocation();
  const navigate = useNavigate();

  // Get username from Login form if passed, otherwise from localStorage
  const locationUsername = location.state?.username;
  const savedUsername = localStorage.getItem("username");
  const initialUsername = locationUsername || savedUsername || "Guest";
  const [username, setUsername] = useState(initialUsername);

  // Load saved profile photo
  const savedPhoto = localStorage.getItem("profilePhoto");
  const [profilePhoto, setProfilePhoto] = useState(savedPhoto || null);

  // Initial contacts
  const initialContacts = [
    { id: 1, name: "Alice", date: "10:30 AM", starred: false, unread: false, isGroup: false, members: [] },
    { id: 2, name: "Bob", date: "Yesterday", starred: false, unread: false, isGroup: false, members: [] },
    { id: 3, name: "Charlie", date: "Monday", starred: false, unread: false, isGroup: false, members: [] },
    { id: 4, name: "David", date: "12/09/2025", starred: false, unread: false, isGroup: false, members: [] },
    { id: 5, name: "Eve", date: "11/09/2025", starred: false, unread: false, isGroup: false, members: [] },
    { id: 6, name: "Frank", date: "08/09/2025", starred: false, unread: false, isGroup: false, members: [] },
    { id: 7, name: "Grace", date: "01/09/2025", starred: false, unread: false, isGroup: false, members: [] },
  ];

  // State
  const [contacts, setContacts] = useState(() => {
    const saved = localStorage.getItem("contacts");
    return saved ? JSON.parse(saved) : initialContacts;
  });

  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showStarredOnly, setShowStarredOnly] = useState(false);

  const [showNewChatModal, setShowNewChatModal] = useState(false);
  const [showNewGroupModal, setShowNewGroupModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showGroupDetailsModal, setShowGroupDetailsModal] = useState(false);
  const [editingGroup, setEditingGroup] = useState(null);

  const [newChatName, setNewChatName] = useState("");
  const [newGroupName, setNewGroupName] = useState("");
  const [groupMemberIds, setGroupMemberIds] = useState([]);

  const longPressTimeoutRef = useRef(null);
  const [contextMenuFor, setContextMenuFor] = useState(null);
  const [contextMenuPos, setContextMenuPos] = useState({ x: 0, y: 0 });

  // Persist username, contacts, and photo
  useEffect(() => {
    if (username) localStorage.setItem("username", username);
  }, [username]);

  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  useEffect(() => {
    if (profilePhoto) localStorage.setItem("profilePhoto", profilePhoto);
    else localStorage.removeItem("profilePhoto");
  }, [profilePhoto]);

  // Toggle menu
  const openThreeDotMenu = () => setMenuOpen((s) => !s);

  // Create new chat
  const handleCreateNewChat = () => {
    if (!newChatName.trim()) return;
    const id = Date.now();
    setContacts((c) => [
      { id, name: newChatName.trim(), date: "Now", starred: false, unread: false, isGroup: false, members: [] },
      ...c,
    ]);
    setNewChatName("");
    setShowNewChatModal(false);
    setMenuOpen(false);
  };

  // Create new group
  const handleCreateNewGroup = () => {
    if (!newGroupName.trim()) return;
    const id = Date.now();
    const group = {
      id,
      name: newGroupName.trim(),
      date: "Now",
      starred: false,
      unread: false,
      isGroup: true,
      members: Array.from(new Set(groupMemberIds)),
    };
    setContacts((c) => [group, ...c]);
    setNewGroupName("");
    setGroupMemberIds([]);
    setShowNewGroupModal(false);
    setMenuOpen(false);
  };

  const openGroupDetails = (group) => {
    setEditingGroup(group);
    setGroupMemberIds(group.members || []);
    setShowGroupDetailsModal(true);
  };

  const saveGroupMembers = () => {
    if (!editingGroup) return;
    setContacts((c) =>
      c.map((ct) =>
        ct.id === editingGroup.id
          ? { ...ct, members: Array.from(new Set(groupMemberIds)) }
          : ct
      )
    );
    setShowGroupDetailsModal(false);
    setEditingGroup(null);
  };

  // Long-press for chat actions
  const onItemPressStart = (e, contact) => {
    e.persist?.();
    const x = e.touches ? e.touches[0].clientX : e.clientX;
    const y = e.touches ? e.touches[0].clientY : e.clientY;
    longPressTimeoutRef.current = setTimeout(() => {
      setContextMenuFor(contact.id);
      setContextMenuPos({ x, y });
    }, 600);
  };

  const onItemPressEnd = () => {
    if (longPressTimeoutRef.current) {
      clearTimeout(longPressTimeoutRef.current);
      longPressTimeoutRef.current = null;
    }
  };

  const toggleStar = (id) => {
    setContacts((c) =>
      c.map((ct) => (ct.id === id ? { ...ct, starred: !ct.starred } : ct))
    );
    setContextMenuFor(null);
  };

  const toggleUnread = (id) => {
    setContacts((c) =>
      c.map((ct) => (ct.id === id ? { ...ct, unread: !ct.unread } : ct))
    );
    setContextMenuFor(null);
  };

  const deleteChat = (id) => {
    setContacts((c) => c.filter((ct) => ct.id !== id));
    setContextMenuFor(null);
  };

  const openChat = (contact) => {
    if (contact.isGroup) {
      openGroupDetails(contact);
    } else {
      navigate(`/chat/${contact.id}`, { state: { contact } });
    }
  };

  const visibleContacts = contacts.filter((c) => {
    if (showStarredOnly && !c.starred) return false;
    if (!search.trim()) return true;
    return c.name.toLowerCase().includes(search.toLowerCase());
  });

  // Settings functions
  const handleUploadPhoto = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => setProfilePhoto(e.target.result);
    reader.readAsDataURL(file);
  };

  const removePhoto = () => setProfilePhoto(null);

  const toggleGroupMemberSelection = (id) => {
    setGroupMemberIds((arr) =>
      arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id]
    );
  };

  useEffect(() => {
    const handleClick = () => setContextMenuFor(null);
    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, []);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="home-container bg-white p-8 rounded-xl shadow-md relative">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold">
            Chats <br /> <span className="text-blue-500">{username}</span>
          </h1>

          {/* 3-dot menu */}
          <div className="relative">
            <button
              onClick={(e) => {
                e.stopPropagation();
                openThreeDotMenu();
              }}
              className="p-2 rounded-full hover:bg-gray-100"
              title="Menu"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                fill="currentColor"
                className="text-gray-700"
                viewBox="0 0 16 16"
              >
                <path d="M3 9.5A1.5 1.5 0 1 1 3 6.5a1.5 1.5 0 0 1 0 3zm5 0A1.5 1.5 0 1 1 8 6.5a1.5 1.5 0 0 1 0 3zm5 0A1.5 1.5 0 1 1 13 6.5a1.5 1.5 0 0 1 0 3z" />
              </svg>
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white border rounded-md shadow-lg z-30">
                <ul>
                  <li>
                    <button
                      className="w-full text-left px-4 py-2 hover:bg-gray-100"
                      onClick={() => {
                        setShowNewChatModal(true);
                        setMenuOpen(false);
                      }}
                    >
                      New Chat
                    </button>
                  </li>
                  <li>
                    <button
                      className="w-full text-left px-4 py-2 hover:bg-gray-100"
                      onClick={() => {
                        setShowNewGroupModal(true);
                        setMenuOpen(false);
                      }}
                    >
                      New Group
                    </button>
                  </li>
                  <li>
                    <button
                      className="w-full text-left px-4 py-2 hover:bg-gray-100"
                      onClick={() => {
                        setShowStarredOnly(true);
                        setMenuOpen(false);
                      }}
                    >
                      Starred
                    </button>
                  </li>
                  <li>
                    <button
                      className="w-full text-left px-4 py-2 hover:bg-gray-100"
                      onClick={() => {
                        setShowSettingsModal(true);
                        setMenuOpen(false);
                      }}
                    >
                      Settings
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Search */}
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border rounded-md px-3 py-2 mb-6 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        {showStarredOnly && (
          <div className="mb-4">
            <button
              className="text-sm px-3 py-1 border rounded-md"
              onClick={() => setShowStarredOnly(false)}
            >
              ← Back to all chats
            </button>
          </div>
        )}

        {/* Contacts */}
        <div>
          {visibleContacts.length === 0 && (
            <div className="text-center text-gray-500 py-6">
              No chats found.
            </div>
          )}

          {visibleContacts.map((contact, index) => (
            <div
              key={contact.id}
              onClick={() => openChat(contact)}
              onMouseDown={(e) => onItemPressStart(e, contact)}
              onMouseUp={onItemPressEnd}
              onMouseLeave={onItemPressEnd}
              onTouchStart={(e) => onItemPressStart(e, contact)}
              onTouchEnd={onItemPressEnd}
              className="cursor-pointer hover:bg-gray-100 transition rounded-lg"
            >
              <div className="flex items-center justify-between py-3">
                <div className="flex items-center">
                  <img
                    src="https://via.placeholder.com/40"
                    alt={contact.name}
                    className="w-10 h-10 rounded-full mr-3"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-800">
                        {contact.name}
                      </span>
                      {contact.isGroup && (
                        <span className="text-xs px-2 py-1 rounded bg-gray-200">
                          Group
                        </span>
                      )}
                      {contact.unread && (
                        <span className="text-xs px-2 py-1 rounded bg-blue-100 text-blue-700">
                          Unread
                        </span>
                      )}
                      {contact.starred && (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          className="text-yellow-500"
                          viewBox="0 0 16 16"
                          fill="currentColor"
                        >
                          <path d="M8 12.146l3.717 2.254-1.002-4.119L13.8 7.57l-4.198-.344L8 3.5 6.398 7.226 2.2 7.57l2.085 2.711-1.002 4.119L8 12.146z" />
                        </svg>
                      )}
                    </div>
                    {contact.isGroup && contact.members.length > 0 && (
                      <div className="text-xs text-gray-500">
                        {contact.members.length} members
                      </div>
                    )}
                  </div>
                </div>
                <span className="text-sm text-gray-500">{contact.date}</span>
              </div>
              {index !== visibleContacts.length - 1 && (
                <hr className="border-gray-200" />
              )}
            </div>
          ))}
        </div>

        {/* Context Menu */}
        {contextMenuFor && (
          <div
            className="absolute z-50"
            style={{ left: contextMenuPos.x + 5, top: contextMenuPos.y + 5 }}
          >
            <div className="bg-white border rounded-md shadow-lg w-40">
              <button
                className="w-full text-left px-3 py-2 hover:bg-gray-100"
                onClick={() => toggleUnread(contextMenuFor)}
              >
                Mark as unread
              </button>
              <button
                className="w-full text-left px-3 py-2 hover:bg-gray-100"
                onClick={() => toggleStar(contextMenuFor)}
              >
                Toggle Starred
              </button>
              <button
                className="w-full text-left px-3 py-2 hover:bg-gray-100 text-red-600"
                onClick={() => deleteChat(contextMenuFor)}
              >
                Delete
              </button>
            </div>
          </div>
        )}

        {/* --- New Chat Modal --- */}
        {showNewChatModal && (
          <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/30">
            <div className="bg-white rounded-md p-6 w-11/12 max-w-md">
              <h3 className="text-lg font-semibold mb-3">New Chat</h3>
              <input
                value={newChatName}
                onChange={(e) => setNewChatName(e.target.value)}
                placeholder="Enter username"
                className="w-full border rounded-md px-3 py-2 mb-4"
              />
              <div className="flex gap-2 justify-end">
                <button
                  className="px-4 py-2"
                  onClick={() => setShowNewChatModal(false)}
                >
                  Cancel
                </button>
                <button
                  className="px-4 py-2 bg-blue-500 text-white rounded-md"
                  onClick={handleCreateNewChat}
                >
                  Create
                </button>
              </div>
            </div>
          </div>
        )}

        {/* --- New Group Modal --- */}
        {showNewGroupModal && (
          <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/30">
            <div className="bg-white rounded-md p-6 w-11/12 max-w-lg">
              <h3 className="text-lg font-semibold mb-3">Create New Group</h3>
              <input
                value={newGroupName}
                onChange={(e) => setNewGroupName(e.target.value)}
                placeholder="Group name"
                className="w-full border rounded-md px-3 py-2 mb-3"
              />

              <div className="mb-3 text-sm text-gray-700">
                Select members (optional):
              </div>
              <div className="max-h-40 overflow-auto mb-4 border rounded p-2">
                {contacts.map((c) => (
                  <label key={c.id} className="flex items-center gap-2 mb-2">
                    <input
                      type="checkbox"
                      checked={groupMemberIds.includes(c.id)}
                      onChange={() => toggleGroupMemberSelection(c.id)}
                    />
                    <span>{c.name}</span>
                  </label>
                ))}
              </div>

              <div className="flex gap-2 justify-end">
                <button
                  className="px-4 py-2"
                  onClick={() => setShowNewGroupModal(false)}
                >
                  Cancel
                </button>
                <button
                  className="px-4 py-2 bg-blue-500 text-white rounded-md"
                  onClick={handleCreateNewGroup}
                >
                  Create Group
                </button>
              </div>
            </div>
          </div>
        )}

        {/* --- Settings Modal --- */}
        {showSettingsModal && (
          <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/30">
            <div className="bg-white rounded-md p-6 w-11/12 max-w-md text-center">
              <h3 className="text-lg font-semibold mb-3">Settings</h3>
              <div className="mb-4">
                <div className="flex justify-center mb-3">
                  {profilePhoto ? (
                    <img
                      src={profilePhoto}
                      alt="Profile"
                      className="w-20 h-20 rounded-full object-cover border"
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
                      No Photo
                    </div>
                  )}
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleUploadPhoto(e.target.files[0])}
                />
                {profilePhoto && (
                  <button
                    onClick={removePhoto}
                    className="block mt-2 text-red-500 text-sm mx-auto"
                  >
                    Remove Photo
                  </button>
                )}
              </div>

              <div className="mb-4">
                <label className="block text-left font-medium mb-1">
                  Username:
                </label>
                <input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full border rounded-md px-3 py-2"
                />
              </div>

              <button
                onClick={() => setShowSettingsModal(false)}
                className="px-4 py-2 bg-blue-500 text-white rounded-md"
              >
                Save
              </button>
            </div>
          </div>
        )}

        {/* --- Group Details Modal --- */}
        {showGroupDetailsModal && editingGroup && (
          <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/30">
            <div className="bg-white rounded-md p-6 w-11/12 max-w-lg">
              <h3 className="text-lg font-semibold mb-3">
                {editingGroup.name} Members
              </h3>
              <div className="max-h-60 overflow-auto mb-4 border rounded p-2">
                {contacts
                  .filter((c) => !c.isGroup)
                  .map((c) => (
                    <label key={c.id} className="flex items-center gap-2 mb-2">
                      <input
                        type="checkbox"
                        checked={groupMemberIds.includes(c.id)}
                        onChange={() => toggleGroupMemberSelection(c.id)}
                      />
                      <span>{c.name}</span>
                    </label>
                  ))}
              </div>

              <div className="flex gap-2 justify-end">
                <button
                  className="px-4 py-2"
                  onClick={() => setShowGroupDetailsModal(false)}
                >
                  Cancel
                </button>
                <button
                  className="px-4 py-2 bg-blue-500 text-white rounded-md"
                  onClick={saveGroupMembers}
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
