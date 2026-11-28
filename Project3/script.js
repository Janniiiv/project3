
// Add task to the list
$(document).ready(function() {
    $('#addTaskButton').on('click', function() {
        var task = $('#taskInput').val().trim();

        if (task !== '') {
            $('#list-container').append($('<li>').text(task));
            $('#taskInput').val('');
        } else {
            alert('Please enter a task');
        }
    });

   // Move task to completed list
    $('#list-container').on('click', 'li', function() {
        $(this).appendTo('#completed-list');
    });
});