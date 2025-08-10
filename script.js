document.addEventListener('DOMContentLoaded', () => {
    const feedbackForm = document.getElementById('feedbackForm');
    const thankYouMessage = document.getElementById('thankYouMessage');
    const openContactBtn = document.getElementById('openContactBtn');
    const contactModal = document.getElementById('contactModal');
    const closeContactBtn = document.getElementById('closeContactBtn');
    const feedbackList = document.getElementById('feedbackList');

    let feedbacks = JSON.parse(localStorage.getItem('feedbacks')) || [];

    const renderFeedbacks = (filterRating = 0) => {
        feedbackList.innerHTML = '';
        feedbacks
            .filter(fb => !filterRating || fb.rating === filterRating)
            .forEach((feedback, index) => {
                const feedbackItem = document.createElement('div');
                feedbackItem.classList.add('feedback-item');
                feedbackItem.innerHTML = `
                    <p><strong>Rating:</strong> ${'★'.repeat(feedback.rating)}</p>
                    <p><strong>Comment:</strong> ${feedback.comment}</p>
                    <div class="feedback-actions">
                        <button class="edit-btn" onclick="editFeedback(${index})">✎ Edit</button>
                        <button class="delete-btn" onclick="deleteFeedback(${index})">🗑 Delete</button>
                    </div>
                `;
                feedbackList.appendChild(feedbackItem);
            });
    };

    window.editFeedback = (index) => {
        const feedback = feedbacks[index];
        document.querySelector(`input[value="${feedback.rating}"]`).checked = true;
        document.getElementById('comment').value = feedback.comment;
        feedbacks.splice(index, 1);
        localStorage.setItem('feedbacks', JSON.stringify(feedbacks));
        renderFeedbacks();
        feedbackForm.style.display = 'block';
        thankYouMessage.style.display = 'none';
    };

    window.deleteFeedback = (index) => {
        feedbacks.splice(index, 1);
        localStorage.setItem('feedbacks', JSON.stringify(feedbacks));
        renderFeedbacks();
    };

    feedbackForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const rating = document.querySelector('input[name="rating"]:checked');
        const comment = document.getElementById('comment').value;

        if (rating && comment) {
            const newFeedback = {
                rating: parseInt(rating.value),
                comment: comment
            };
            feedbacks.push(newFeedback);
            localStorage.setItem('feedbacks', JSON.stringify(feedbacks));

            console.log('Rating:', rating.value);
            console.log('Comment:', comment);

            feedbackForm.reset();
            feedbackForm.style.display = 'none';
            thankYouMessage.style.display = 'block';
            renderFeedbacks();
        } else {
            alert('Please provide both a rating and a comment.');
        }
    });

    if (openContactBtn) {
        openContactBtn.addEventListener('click', (e) => {
            e.preventDefault();
            contactModal.style.display = 'block';
        });
    }

    if (closeContactBtn) {
        closeContactBtn.addEventListener('click', () => {
            contactModal.style.display = 'none';
        });
    }

    window.addEventListener('click', (event) => {
        if (event.target == contactModal || event.target.closest('.close-button')) {
            contactModal.style.display = 'none';
        }
    });

    // Filter functionality
    document.getElementById('searchInput').addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filtered = feedbacks.filter(fb => 
            fb.comment.toLowerCase().includes(searchTerm)
        );
        feedbackList.innerHTML = '';
        filtered.forEach(renderFeedbackItem);
    });

    document.getElementById('ratingFilter').addEventListener('change', (e) => {
        renderFeedbacks(parseInt(e.target.value));
    });

    renderFeedbacks();
});

const renderFeedbackItem = (feedback, index) => {
    const item = document.createElement('div');
    item.classList.add('feedback-item');
    item.innerHTML = `
        <p><strong>Rating:</strong> ${'★'.repeat(feedback.rating)}</p>
        <p><strong>Comment:</strong> ${feedback.comment}</p>
        <div class="feedback-actions">
            <button class="edit-btn" onclick="editFeedback(${index})">✎ Edit</button>
            <button class="delete-btn" onclick="deleteFeedback(${index})">🗑 Delete</button>
        </div>
    `;
    feedbackList.appendChild(item);
};