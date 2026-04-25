// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.

document.addEventListener('DOMContentLoaded', () => {
    const addTripButton = document.getElementById('addTripButton');
    const mainBoxSurface = document.getElementById('mainBoxSurface');
    const submittedTripsList = document.getElementById('submittedTripsList');
    const trips = [];
    let editingTripId = null;

    if (!addTripButton || !mainBoxSurface || !submittedTripsList) {
        return;
    }

    const ratingOptions = `
        <option value="">Choose rating</option>
        <option value="1">1 - Poor</option>
        <option value="2">2 - Fair</option>
        <option value="3">3 - Good</option>
        <option value="4">4 - Great</option>
        <option value="5">5 - Excellent</option>
    `;

    const closeTripMenus = () => {
        submittedTripsList.querySelectorAll('.submitted-trip-actions').forEach((actions) => {
            actions.hidden = true;
        });
    };

    const saveTrip = async (tripData) => {
        const isEditing = Boolean(editingTripId);
        const response = await fetch(isEditing ? `/api/trips/${editingTripId}` : '/api/trips', {
            method: isEditing ? 'PUT' : 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(tripData)
        });

        if (!response.ok) {
            throw new Error('Could not save trip.');
        }

        return response.json();
    };

    const deleteTrip = async (tripId) => {
        const response = await fetch(`/api/trips/${tripId}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error('Could not delete trip.');
        }
    };

    const getTripDateRange = (trip) => {
        if (trip.startDate && trip.endDate) {
            return `${trip.startDate} to ${trip.endDate}`;
        }

        return trip.startDate || trip.endDate || '';
    };

    const renderTripCard = (trip) => {
        const existingCard = submittedTripsList.querySelector(`[data-trip-id="${trip.id}"]`);
        const tripCard = existingCard || document.createElement('div');
        const metaParts = [];

        const tripDateRange = getTripDateRange(trip);

        if (tripDateRange) {
            metaParts.push(tripDateRange);
        }

        if (trip.rating) {
            metaParts.push(`${trip.rating}/5`);
        }

        tripCard.className = 'submitted-trip-card';
        tripCard.dataset.tripId = trip.id;
        tripCard.innerHTML = `
            <div class="side-dash-copy">
                <p></p>
                <span></span>
            </div>
            <div class="submitted-trip-menu">
                <button class="submitted-trip-menu-button" type="button" data-trip-menu-toggle aria-label="Trip actions">...</button>
                <div class="submitted-trip-actions" hidden>
                    <button class="submitted-trip-action" type="button" data-edit-trip>Edit</button>
                    <button class="submitted-trip-action submitted-trip-action-danger" type="button" data-delete-trip>Delete</button>
                </div>
            </div>
        `;

        tripCard.querySelector('p').textContent = trip.title;
        tripCard.querySelector('span').textContent = metaParts.join(' - ') || 'No date or rating';

        if (!existingCard) {
            submittedTripsList.prepend(tripCard);
        }
    };

    const renderReadOnlyTrip = (trip) => {
        const peopleMarkup = trip.people.length
            ? trip.people.map((person) => `<li></li>`).join('')
            : '<li>No people added</li>';
        const placesMarkup = trip.places.length
            ? trip.places.map(() => `
                <div class="readonly-place-card">
                    <div class="readonly-place-header">
                        <h3 class="readonly-place-title"></h3>
                        <span class="readonly-rating"></span>
                    </div>
                    <p class="readonly-info"></p>
                </div>
            `).join('')
            : '<p class="readonly-empty">No places visited added.</p>';

        mainBoxSurface.innerHTML = `
            <div class="readonly-trip">
                <div class="main-form-header">
                    <div>
                        <h1 class="main-header"></h1>
                        <p class="main-subtitle"></p>
                    </div>
                </div>

                <div class="readonly-trip-grid">
                    <div class="readonly-detail-card">
                        <span class="readonly-label">Trip Date Range</span>
                        <p class="readonly-value" data-trip-date></p>
                    </div>
                    <div class="readonly-detail-card">
                        <span class="readonly-label">Overall Rating</span>
                        <p class="readonly-value" data-trip-rating></p>
                    </div>
                </div>

                <section class="readonly-section">
                    <h2 class="trip-form-section-title">People</h2>
                    <ul class="readonly-list">${peopleMarkup}</ul>
                </section>

                <section class="readonly-section">
                    <h2 class="trip-form-section-title">Places Visited</h2>
                    <div class="readonly-places">${placesMarkup}</div>
                </section>
            </div>
        `;

        mainBoxSurface.querySelector('.main-header').textContent = trip.title;
        mainBoxSurface.querySelector('[data-trip-date]').textContent = getTripDateRange(trip) || 'No date range added';
        mainBoxSurface.querySelector('[data-trip-rating]').textContent = trip.rating ? `${trip.rating}/5` : 'No rating added';

        mainBoxSurface.querySelectorAll('.readonly-list li').forEach((item, index) => {
            if (trip.people[index]) {
                item.textContent = trip.people[index];
            }
        });

        mainBoxSurface.querySelectorAll('.readonly-place-card').forEach((card, index) => {
            const place = trip.places[index];

            card.querySelector('.readonly-place-title').textContent = place.name || `Place ${index + 1}`;
            card.querySelector('.readonly-rating').textContent = place.rating ? `${place.rating}/5` : 'No rating';
            card.querySelector('.readonly-info').textContent = place.info || 'No extra info added.';
        });
    };

    const renumberPeople = (peopleList) => {
        peopleList.querySelectorAll('.person-entry').forEach((entry, index) => {
            const label = entry.querySelector('.entry-title');

            if (label) {
                label.textContent = `Person ${index + 1}`;
            }
        });
    };

    const renumberPlaces = (placesList) => {
        placesList.querySelectorAll('.place-entry').forEach((entry, index) => {
            const title = entry.querySelector('.place-entry-title');

            if (title) {
                title.textContent = `Place ${index + 1}`;
            }
        });
    };

    const renderTripForm = (trip = null) => {
        editingTripId = trip?.id || null;

        mainBoxSurface.innerHTML = `
            <div class="main-form-header">
                <div>
                    <h1 class="main-header">${trip ? 'Edit Trip' : 'Add Trip'}</h1>
                    <p class="main-subtitle">Fill in the basic trip details.</p>
                </div>
                <button class="submit-trip-button" type="submit" form="tripForm">${trip ? 'Save' : 'Submit'}</button>
            </div>

            <form class="trip-form" id="tripForm">
                <div class="trip-form-field">
                    <label class="trip-form-label" for="tripTitle">Trip Title</label>
                    <input class="trip-form-input" id="tripTitle" name="tripTitle" type="text" placeholder="Trip Title">
                </div>

                <div class="trip-form-field trip-date-range-field">
                    <label class="trip-form-label">Trip Date Range</label>
                    <div class="trip-date-range">
                        <input class="trip-form-input" id="tripStartDate" name="tripStartDate" type="date" aria-label="Trip start date">
                        <input class="trip-form-input" id="tripEndDate" name="tripEndDate" type="date" aria-label="Trip end date">
                    </div>
                </div>

                <div class="trip-form-field">
                    <label class="trip-form-label" for="tripRating">Overall Rating</label>
                    <select class="trip-form-select" id="tripRating" name="tripRating">${ratingOptions}</select>
                </div>

                <div class="trip-form-section trip-form-field-wide">
                    <div class="trip-form-section-header">
                        <div>
                            <h2 class="trip-form-section-title">People</h2>
                            <p class="trip-form-section-subtitle">Optional people who joined this trip.</p>
                        </div>
                        <button class="trip-form-action" id="addPersonButton" type="button">+ Add person</button>
                    </div>

                    <div class="people-list" id="peopleList"></div>
                </div>

                <div class="trip-form-section trip-form-field-wide">
                    <div class="trip-form-section-header">
                        <div>
                            <h2 class="trip-form-section-title">Places Visited</h2>
                            <p class="trip-form-section-subtitle">Add each stop from the trip.</p>
                        </div>
                        <button class="trip-form-action" id="addPlaceButton" type="button">+ Add place</button>
                    </div>

                    <div class="places-list" id="placesList"></div>
                </div>
            </form>
        `;

        const addPersonButton = document.getElementById('addPersonButton');
        const peopleList = document.getElementById('peopleList');
        const addPlaceButton = document.getElementById('addPlaceButton');
        const placesList = document.getElementById('placesList');
        const tripForm = document.getElementById('tripForm');

        if (!addPersonButton || !peopleList || !addPlaceButton || !placesList || !tripForm) {
            return;
        }

        const addPerson = (name = '') => {
            const personNumber = peopleList.children.length + 1;

            peopleList.insertAdjacentHTML('beforeend', `
                <div class="person-entry">
                    <div class="entry-header">
                        <label class="trip-form-label entry-title" for="personName${personNumber}">Person ${personNumber}</label>
                        <button class="entry-delete-button" type="button" data-delete-entry>Delete</button>
                    </div>
                    <input class="trip-form-input" id="personName${personNumber}" name="people[]" type="text" placeholder="Name">
                </div>
            `);

            peopleList.lastElementChild.querySelector('input').value = name;
        };

        const addPlace = (place = {}) => {
            const placeNumber = placesList.children.length + 1;

            placesList.insertAdjacentHTML('beforeend', `
                <div class="place-entry">
                    <div class="place-entry-header">
                        <h3 class="place-entry-title">Place ${placeNumber}</h3>
                        <button class="entry-delete-button" type="button" data-delete-entry>Delete</button>
                    </div>

                    <div class="place-entry-grid">
                        <div class="trip-form-field">
                            <label class="trip-form-label" for="placeName${placeNumber}">Place Name</label>
                            <input class="trip-form-input" id="placeName${placeNumber}" name="placeNames[]" type="text" placeholder="Stanley Park">
                        </div>

                        <div class="trip-form-field">
                            <label class="trip-form-label" for="placeRating${placeNumber}">Place Rating</label>
                            <select class="trip-form-select" id="placeRating${placeNumber}" name="placeRatings[]">${ratingOptions}</select>
                        </div>

                        <div class="trip-form-field place-entry-info">
                            <label class="trip-form-label" for="placeInfo${placeNumber}">Extra Info</label>
                            <textarea class="trip-form-textarea" id="placeInfo${placeNumber}" name="placeInfo[]" placeholder="Notes, highlights, costs, food, or memories"></textarea>
                        </div>
                    </div>
                </div>
            `);

            const placeEntry = placesList.lastElementChild;

            placeEntry.querySelector('[name="placeNames[]"]').value = place.name || '';
            placeEntry.querySelector('[name="placeRatings[]"]').value = place.rating || '';
            placeEntry.querySelector('[name="placeInfo[]"]').value = place.info || '';
        };

        document.getElementById('tripTitle').value = trip?.title || '';
        document.getElementById('tripStartDate').value = trip?.startDate || '';
        document.getElementById('tripEndDate').value = trip?.endDate || '';
        document.getElementById('tripRating').value = trip?.rating || '';
        trip?.people.forEach(addPerson);
        trip?.places.forEach(addPlace);

        addPersonButton.addEventListener('click', () => addPerson());
        addPlaceButton.addEventListener('click', () => addPlace());

        tripForm.addEventListener('submit', async (event) => {
            event.preventDefault();

            const tripData = {
                title: document.getElementById('tripTitle')?.value.trim() || 'Untitled Trip',
                startDate: document.getElementById('tripStartDate')?.value || '',
                endDate: document.getElementById('tripEndDate')?.value || '',
                rating: document.getElementById('tripRating')?.value || '',
                people: Array.from(peopleList.querySelectorAll('[name="people[]"]'))
                    .map((input) => input.value.trim())
                    .filter(Boolean),
                places: Array.from(placesList.querySelectorAll('.place-entry')).map((entry) => ({
                    name: entry.querySelector('[name="placeNames[]"]')?.value.trim() || '',
                    rating: entry.querySelector('[name="placeRatings[]"]')?.value || '',
                    info: entry.querySelector('[name="placeInfo[]"]')?.value.trim() || ''
                })).filter((place) => place.name || place.rating || place.info)
            };

            try {
                const savedTrip = await saveTrip(tripData);
                const existingIndex = trips.findIndex((storedTrip) => storedTrip.id === savedTrip.id);

                if (existingIndex >= 0) {
                    trips[existingIndex] = savedTrip;
                } else {
                    trips.unshift(savedTrip);
                }

                renderTripCard(savedTrip);
                renderTripForm();
            } catch (error) {
                alert(error.message);
            }
        });

        peopleList.addEventListener('click', (event) => {
            if (!event.target.matches('[data-delete-entry]')) {
                return;
            }

            event.target.closest('.person-entry')?.remove();
            renumberPeople(peopleList);
        });

        placesList.addEventListener('click', (event) => {
            if (!event.target.matches('[data-delete-entry]')) {
                return;
            }

            event.target.closest('.place-entry')?.remove();
            renumberPlaces(placesList);
        });
    };

    addTripButton.addEventListener('click', () => renderTripForm());

    document.addEventListener('click', (event) => {
        if (!event.target.closest('.submitted-trip-menu')) {
            closeTripMenus();
        }
    });

    submittedTripsList.addEventListener('click', async (event) => {
        const tripCard = event.target.closest('.submitted-trip-card');

        if (!tripCard) {
            return;
        }

        const tripId = tripCard.dataset.tripId;

        if (event.target.matches('[data-trip-menu-toggle]')) {
            const menu = tripCard.querySelector('.submitted-trip-actions');

            submittedTripsList.querySelectorAll('.submitted-trip-actions').forEach((actions) => {
                if (actions !== menu) {
                    actions.hidden = true;
                }
            });

            if (menu) {
                menu.hidden = !menu.hidden;
            }

            return;
        }

        if (event.target.matches('[data-delete-trip]')) {
            closeTripMenus();
            const tripIndex = trips.findIndex((trip) => trip.id === tripId);

            try {
                await deleteTrip(tripId);

                if (tripIndex >= 0) {
                    trips.splice(tripIndex, 1);
                }

                tripCard.remove();
            } catch (error) {
                alert(error.message);
            }

            return;
        }

        if (event.target.matches('[data-edit-trip]')) {
            closeTripMenus();
            const trip = trips.find((storedTrip) => storedTrip.id === tripId);

            if (trip) {
                renderTripForm(trip);
            }

            return;
        }

        if (!event.target.closest('.submitted-trip-menu')) {
            closeTripMenus();
            const trip = trips.find((storedTrip) => storedTrip.id === tripId);

            if (trip) {
                renderReadOnlyTrip(trip);
            }
        }
    });

    fetch('/api/trips')
        .then((response) => {
            if (!response.ok) {
                throw new Error('Could not load saved trips.');
            }

            return response.json();
        })
        .then((savedTrips) => {
            trips.splice(0, trips.length, ...savedTrips);
            savedTrips.slice().reverse().forEach(renderTripCard);
        })
        .catch((error) => {
            console.error(error);
        });
});
