const PROFILE_KEY = 'streetformProfile';

document.addEventListener('DOMContentLoaded', () => {
	const createSection = document.getElementById('createProfileSection');
	const existingSection = document.getElementById('existingProfileSection');
	const profileDetails = document.getElementById('profileDetails');
	const form = document.getElementById('createProfileForm');
	const editBtn = document.getElementById('editProfileBtn');
	const clearBtn = document.getElementById('clearProfileBtn');

	if (!createSection || !existingSection || !form || !profileDetails) {
		return;
	}

	const inputs = {
		fullName: document.getElementById('fullName'),
		email: document.getElementById('email'),
		experience: document.getElementById('experience'),
		style: document.getElementById('style')
	};

	let currentProfile = null;

	const showCreateSection = () => {
		createSection.classList.remove('hidden');
		createSection.classList.add('visible');
		existingSection.classList.add('hidden');
		existingSection.classList.remove('visible');
	};

	const showExistingSection = () => {
		createSection.classList.add('hidden');
		createSection.classList.remove('visible');
		existingSection.classList.remove('hidden');
		existingSection.classList.add('visible');
	};

	const renderProfile = (profile) => {
		profileDetails.innerHTML = `
			<div>
				<p class="text-sm uppercase tracking-wide text-brand-slate">Full Name</p>
				<p class="text-2xl font-bold text-brand-dark">${profile.fullName}</p>
			</div>
			<div>
				<p class="text-sm uppercase tracking-wide text-brand-slate">Email</p>
				<p class="text-xl text-brand-dark">${profile.email}</p>
			</div>
			<div>
				<p class="text-sm uppercase tracking-wide text-brand-slate">Experience Level</p>
				<p class="text-xl text-brand-dark">${profile.experience}</p>
			</div>
			<div>
				<p class="text-sm uppercase tracking-wide text-brand-slate">Preferred Style</p>
				<p class="text-xl text-brand-dark">${profile.style || 'Not specified'}</p>
			</div>
			<div>
				<p class="text-sm uppercase tracking-wide text-brand-slate">Last Updated</p>
				<p class="text-brand-dark">${new Date(profile.updatedAt).toLocaleString()}</p>
			</div>
		`;
	};

	const populateForm = (profile) => {
		inputs.fullName.value = profile.fullName || '';
		inputs.email.value = profile.email || '';
		inputs.experience.value = profile.experience || 'Beginner';
		const styleValue = profile.style && Array.from(inputs.style.options).some((option) => option.value === profile.style)
			? profile.style
			: 'Street';
		inputs.style.value = styleValue;
	};

	const loadProfile = () => {
		const storedProfile = localStorage.getItem(PROFILE_KEY);
		if (!storedProfile) {
			showCreateSection();
			return;
		}

		try {
			currentProfile = JSON.parse(storedProfile);
			renderProfile(currentProfile);
			showExistingSection();
		} catch (error) {
			console.error('Unable to parse stored profile data', error);
			localStorage.removeItem(PROFILE_KEY);
			showCreateSection();
		}
	};

	form.addEventListener('submit', (event) => {
		event.preventDefault();

		const profileData = {
			fullName: inputs.fullName.value.trim(),
			email: inputs.email.value.trim(),
			experience: inputs.experience.value,
			style: inputs.style.value,
			updatedAt: Date.now()
		};

		localStorage.setItem(PROFILE_KEY, JSON.stringify(profileData));
		currentProfile = profileData;
		renderProfile(profileData);
		showExistingSection();
		form.reset();
	});

	editBtn?.addEventListener('click', () => {
		if (!currentProfile) {
			return;
		}
		populateForm(currentProfile);
		showCreateSection();
		inputs.fullName.focus();
	});

	clearBtn?.addEventListener('click', () => {
		localStorage.removeItem(PROFILE_KEY);
		currentProfile = null;
		profileDetails.innerHTML = '<p class="text-gray-700">We’ll display your saved profile here once it’s created.</p>';
		form.reset();
		showCreateSection();
	});

	loadProfile();
});
