1.QUESTION: What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?

 ANSWER:
 JavaScript (getElementById, getElementsByClassName, querySelector, querySelectorAll) — These are used to select elements from the DOM.

A. getElementById:
   1. An HTML page ID is unique.
   2. Using getElementById returns only one element.
   3. Even if there are multiple Ids with the same name, getElementById shows the fastest method.(According to HTML rules, IDs should not be duplicated.)
   4. It does not return an HTMLCollection or NodeList, but directly an element.


B. getElementsByClassName:
    1. Selecting elements by class selects all elements that have the same class.

    2. Returns multiple elements.  
    3. It's not an array, it's an HTMLCollection.
    4. Specific element can be accessed by index number. 

    5. All elements can be accessed using a loop.
    6. This is a live collection. The collection automatically updates when the DOM changes.

    7. No need to use dot (.) .
    
C. querySelector:
    1. Using CSS selectors, elements can be selected by ID, class, tag — all of which can be selected.

    2. Returns only the first matching element.
    3. Returns HTMLElement object.
    4. Dot (.) and hash (#) must be used.
    5. Advanced selector can be used. document.querySelector("div p");


D. querySelectorAll:
   1.Use CSS selectors to select multiple elements. Class, id, tag — all can be selected.

    2. Returns all matching elements (NodeList).
    3. Specific elements can be accessed using the index number.

    4. The forEach loop can be used.
    5. Dot (.) and hash (#) must be used.
    6. This is a static collection (not live). It does not automatically update if the DOM changes. 
    
2.QUESTION: How do you create and insert a new element into the DOM?

 ANSWER:
   Step-1. Creating a new element.
    const newElement = document.createElement("p");

   step-2. Adding content or attributes to an element.
    newElement.innerText = "Hello, I am Jui";
    newElement.id = "newP";
    newElement.className = "text";

  Step-3: Insert into DOM.
    .appendChild() or .insertBefore() is used to select where in the DOM want to insert.

    const container = document.getElementById("container");
    container.appendChild(newElement);

 
3.QUESTION: What is Event Bubbling? And how does it work?

 ANSWER: 
     When an event is triggered on an element (such as a click), that event "bubbles" from the child element to the parent element, meaning that the event is also triggered on the elements above it if they have listeners.

  Steps:
    1.The event starts from the target element
    2.Then propagates upwards to the ancestor elements
    3.If all parent elements have listeners, they are triggered

    4.Bubbling occurs in the case of event types: click, keypress, mouseover, etc.
  
   First the click listener of the child element is triggered. Then the event goes to the parent element. This is called event bubbling.

   
4.QUESTION: What is Event Delegation in JavaScript? Why is it useful?

   ANSWER:
   Event Delegation = Handling events of child elements with parent element
   A parent element handles events from multiple child elements, without providing a separate listener for each child element.
   The listener is attached to the parent element. The event target property can be used to determine which child element triggered the event.

   Why is Event Delegation useful?
   1. Attaching a separate event listener to each child element takes up a lot of memory. All children can be handled with a single parent listener.

   2. If a new child element is added at runtime, the parent listener will automatically fire.
   3. Code is simple and maintainable.


5. QUESTION: 5. What is the difference between preventDefault() and stopPropagation() methods?

ANSWER: 
a. preventDefault()
   1. This is used to prevent the default behavior of an event.
   2. It stops what the browser would normally do (such as following a link or submitting a form).
   3. Common use cases: link click, form submit, right-click menu, keypress, etc.
   4. Useful for controlling user interaction.
   5. The alert will appear but the page will not go to Google.


b. stopPropagation()
   1. Stops event bubbling / capturing.
   2. Clicking on a child can prevent the parent event.
   3. Use case: control nested elements event handling.
   4. output: When the button is clicked, only Child clicked! will be printed. Parent listener will not be triggered.