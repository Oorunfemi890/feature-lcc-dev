import React, { useState } from "react";
import Modal from "@components/common/Modal/Modal";
import { CommonModalProps, MemberData } from "@interface";
import { Utility } from '@lib/utils';
const { getSafeValue, formatDate } = Utility

const MemberProfileModal = ({ isOpen, onClose }: CommonModalProps) => {
    const [searchEmail, setSearchEmail] = useState<string>('');
    const [memberData, setMemberData] = useState<MemberData | null>(null);
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [editData, setEditData] = useState<MemberData>({} as MemberData);
    const [showNotFound, setShowNotFound] = useState<boolean>(false);
    const [showCreateProfile, setShowCreateProfile] = useState<boolean>(false);
    const [newProfileData, setNewProfileData] = useState<MemberData>({} as MemberData);
    const [showSuccess, setShowSuccess] = useState<boolean>(false);
    const [successMessage, setSuccessMessage] = useState<string>('');

    // Mock member data (in real app, this would be from database)
    const mockMember: MemberData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@email.com',
        phone: '(555) 123-4567',
        address: '123 Main St, Your City',
        dateOfBirth: '1985-06-15',
        maritalStatus: 'married',
        occupation: 'Teacher',
        memberSince: '2020-01-15',
        interests: ['Youth Ministry', 'Choir']
    };

    const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (searchEmail === 'john.doe@email.com') {
            setMemberData(mockMember);
            setEditData(mockMember);
            setShowNotFound(false);
        } else {
            setShowNotFound(true);
            setMemberData(null);
        }
    };

    const handleUpdate = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log('Updated member data:', editData);
        setMemberData(editData);
        setIsEditing(false);
        setSuccessMessage('Member profile updated successfully!');
        setShowSuccess(true);
        
        // Close modal after 2 seconds
        setTimeout(() => {
            onClose();
            setShowSuccess(false);
            resetModal();
        }, 2000);
    };

    const handleCreateProfile = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log('Creating new profile:', newProfileData);
        
        // Set the member data with the new profile
        const newMember = {
            ...newProfileData,
            email: searchEmail,
            memberSince: new Date().toISOString().split('T')[0]
        };
        
        setMemberData(newMember);
        setEditData(newMember);
        setShowCreateProfile(false);
        setShowNotFound(false);
        setSuccessMessage('New member profile created successfully!');
        setShowSuccess(true);
        
        // Close modal after 2 seconds
        setTimeout(() => {
            onClose();
            setShowSuccess(false);
            resetModal();
        }, 2000);
    };

    const resetModal = () => {
        setMemberData(null);
        setSearchEmail('');
        setShowNotFound(false);
        setShowCreateProfile(false);
        setNewProfileData({} as MemberData);
        setShowSuccess(false);
        setSuccessMessage('');
    };

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Member Profile Management">
            <div className="space-y-4">
                {showSuccess ? (
                    <div className="text-center space-y-6 py-8">
                        {/* Success Card */}
                        <div className="bg-green-50 border border-green-200 rounded-xl p-8">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-semibold text-green-800 mb-2">Success!</h3>
                            <p className="text-green-600">{successMessage}</p>
                        </div>
                        <p className="text-gray-500 text-sm">Modal will close automatically...</p>
                    </div>
                ) : !memberData && !showNotFound && !showCreateProfile ? (
                    <form onSubmit={handleSearch} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Search by Email Address</label>
                            <input
                                type="email"
                                required
                                value={searchEmail}
                                onChange={(e) => setSearchEmail(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                                placeholder="Enter member's email address"
                            />
                            <p className="text-xs text-gray-500 mt-1">Demo: Try john.doe@email.com</p>
                        </div>
                        <button
                            type="submit"
                            className="w-full px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:from-indigo-600 hover:to-purple-700 transition-all duration-200"
                        >
                            Search Member
                        </button>
                    </form>
                ) : showNotFound && !showCreateProfile ? (
                    <div className="text-center space-y-6">
                        {/* Not Found Card */}
                        <div className="bg-red-50 border border-red-200 rounded-xl p-8">
                            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-semibold text-red-800 mb-2">Member Not Found</h3>
                            <p className="text-red-600 mb-1">No member found with email:</p>
                            <p className="font-medium text-red-700 mb-4">{searchEmail}</p>
                            <p className="text-sm text-red-600">Would you like to create a new profile for this member?</p>
                        </div>

                        {/* Action Buttons */}
                        <div className="space-y-3">
                            <button
                                onClick={() => {
                                    setShowCreateProfile(true);
                                    setNewProfileData({ ...newProfileData, email: searchEmail });
                                }}
                                className="w-full px-6 py-3 bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-lg hover:from-green-600 hover:to-teal-700 transition-all duration-200 font-medium"
                            >
                                Create New Profile
                            </button>
                            <button
                                onClick={() => { setShowNotFound(false); setSearchEmail(''); }}
                                className="w-full px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors duration-200"
                            >
                                Try Different Email
                            </button>
                        </div>
                    </div>
                ) : showCreateProfile ? (
                    <div className="space-y-6">
                        {/* Create Profile Header */}
                        <div className="text-center bg-green-50 border border-green-200 rounded-xl p-6">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-semibold text-green-800 mb-2">Create New Member Profile</h3>
                            <p className="text-green-600 text-sm">Email: {searchEmail}</p>
                        </div>

                        {/* Create Profile Form */}
                        <form onSubmit={handleCreateProfile} className="space-y-4">
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
                                    <input
                                        type="text"
                                        required
                                        value={getSafeValue(newProfileData.firstName)}
                                        onChange={(e) => setNewProfileData({ ...newProfileData, firstName: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors duration-200"
                                        placeholder="First name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
                                    <input
                                        type="text"
                                        required
                                        value={getSafeValue(newProfileData.lastName)}
                                        onChange={(e) => setNewProfileData({ ...newProfileData, lastName: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors duration-200"
                                        placeholder="Last name"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                                <input
                                    type="tel"
                                    value={getSafeValue(newProfileData.phone)}
                                    onChange={(e) => setNewProfileData({ ...newProfileData, phone: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors duration-200"
                                    placeholder="Phone number"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                                <textarea
                                    value={getSafeValue(newProfileData.address)}
                                    onChange={(e) => setNewProfileData({ ...newProfileData, address: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors duration-200 h-16 resize-none"
                                    placeholder="Home address"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth</label>
                                    <input
                                        type="date"
                                        value={getSafeValue(newProfileData.dateOfBirth)}
                                        onChange={(e) => setNewProfileData({ ...newProfileData, dateOfBirth: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors duration-200"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Marital Status</label>
                                    <select
                                        value={getSafeValue(newProfileData.maritalStatus)}
                                        onChange={(e) => setNewProfileData({ ...newProfileData, maritalStatus: e.target.value })}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors duration-200"
                                    >
                                        <option value="">Select status</option>
                                        <option value="single">Single</option>
                                        <option value="married">Married</option>
                                        <option value="divorced">Divorced</option>
                                        <option value="widowed">Widowed</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Occupation</label>
                                <input
                                    type="text"
                                    value={getSafeValue(newProfileData.occupation)}
                                    onChange={(e) => setNewProfileData({ ...newProfileData, occupation: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors duration-200"
                                    placeholder="Occupation"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Ministry Interests</label>
                                <input
                                    type="text"
                                    value={getSafeValue(newProfileData.interests)}
                                    onChange={(e) => setNewProfileData({ ...newProfileData, interests: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-colors duration-200"
                                    placeholder="e.g., Youth Ministry, Choir, Worship Team"
                                />
                            </div>

                            <div className="flex space-x-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setShowCreateProfile(false)}
                                    className="flex-1 px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 px-4 py-3 bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-lg hover:from-green-600 hover:to-teal-700 transition-all duration-200 font-medium"
                                >
                                    Create Profile
                                </button>
                            </div>
                        </form>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {/* User Avatar Card Header */}
                        <div className="relative bg-gradient-to-r from-indigo-500 to-purple-600 rounded-t-lg -mx-6 -mt-6 px-6 pt-8 pb-16">
                            <div className="flex flex-col items-center">
                                {/* Avatar */}
                                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg mb-3">
                                    <span className="text-2xl font-bold text-indigo-600">
                                        {getSafeValue(memberData?.firstName)?.charAt(0)}{getSafeValue(memberData?.lastName)?.charAt(0)}
                                    </span>
                                </div>
                                {/* Name */}
                                <h3 className="text-xl font-bold text-white text-center">
                                    {memberData?.firstName} {memberData?.lastName}
                                </h3>
                                <p className="text-indigo-100 text-sm">{memberData?.email}</p>
                            </div>
                            
                            {/* Action Buttons */}
                            <div className="absolute top-4 right-4 space-x-2">
                                {!isEditing ? (
                                    <button
                                        onClick={() => setIsEditing(true)}
                                        className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white rounded-lg hover:bg-white/30 transition-colors duration-200 text-sm"
                                    >
                                        Edit
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => setIsEditing(false)}
                                        className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white rounded-lg hover:bg-white/30 transition-colors duration-200 text-sm"
                                    >
                                        Cancel
                                    </button>
                                )}
                                <button
                                    onClick={resetModal}
                                    className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white rounded-lg hover:bg-white/30 transition-colors duration-200 text-sm"
                                >
                                    New
                                </button>
                            </div>
                        </div>

                        {/* Card Content */}
                        <div className="px-2">
                            {isEditing ? (
                                <form onSubmit={handleUpdate} className="space-y-4">
                                    <div className="grid grid-cols-2 gap-3">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                                            <input
                                                type="text"
                                                value={getSafeValue(editData.firstName)}
                                                onChange={(e) => setEditData({ ...editData, firstName: e.target.value })}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                                            <input
                                                type="text"
                                                value={getSafeValue(editData.lastName)}
                                                onChange={(e) => setEditData({ ...editData, lastName: e.target.value })}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                                        <input
                                            type="tel"
                                            value={getSafeValue(editData.phone)}
                                            onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                                        <textarea
                                            value={getSafeValue(editData.address)}
                                            onChange={(e) => setEditData({ ...editData, address: e.target.value })}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200 h-16 resize-none"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Occupation</label>
                                        <input
                                            type="text"
                                            value={getSafeValue(editData.occupation)}
                                            onChange={(e) => setEditData({ ...editData, occupation: e.target.value })}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="w-full px-4 py-3 bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-lg hover:from-green-600 hover:to-teal-700 transition-all duration-200 font-medium"
                                    >
                                        Save Changes
                                    </button>
                                </form>
                            ) : (
                                <div className="space-y-4">
                                    {/* Member Details Cards */}
                                    <div className="grid grid-cols-1 gap-3">
                                        <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-indigo-500">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                                                    <span className="text-indigo-600">📞</span>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-gray-500">Phone</p>
                                                    <p className="font-medium">{getSafeValue(memberData?.phone)}</p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-purple-500">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                                                    <span className="text-purple-600">🏠</span>
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-sm text-gray-500">Address</p>
                                                    <p className="font-medium">{getSafeValue(memberData?.address)}</p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="bg-gray-50 p-3 rounded-lg">
                                                <p className="text-xs text-gray-500 uppercase tracking-wide">Date of Birth</p>
                                                <p className="font-medium text-sm">{formatDate(memberData?.dateOfBirth)}</p>
                                            </div>
                                            <div className="bg-gray-50 p-3 rounded-lg">
                                                <p className="text-xs text-gray-500 uppercase tracking-wide">Marital Status</p>
                                                <p className="font-medium text-sm">{getSafeValue(memberData?.maritalStatus)}</p>
                                            </div>
                                        </div>

                                        <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-green-500">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                                    <span className="text-green-600">💼</span>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-gray-500">Occupation</p>
                                                    <p className="font-medium">{getSafeValue(memberData?.occupation)}</p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-3">
                                            <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                                                <p className="text-xs text-blue-600 uppercase tracking-wide font-medium">Member Since</p>
                                                <p className="font-bold text-blue-800">{formatDate(memberData?.memberSince)}</p>
                                            </div>
                                            <div className="bg-yellow-50 p-3 rounded-lg border border-yellow-200">
                                                <p className="text-xs text-yellow-600 uppercase tracking-wide font-medium">Ministry Interests</p>
                                                <p className="font-medium text-yellow-800 text-sm">{getSafeValue(memberData?.interests)}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </Modal>
    );
};

export default MemberProfileModal;