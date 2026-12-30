##### **Angular Forms**





###### **A. Introduction to Angular Forms**







**1. What are Angular Forms?**





&#x20;      **it is used to collect info from users through input fields** 



**login page** 

**registration form**

**contact form**





**2. Why are Forms Required?**





&#x20;     **standardized data**

&#x20;     **systematic database entry** 

&#x20;     **fewer errors and missing details** 

&#x20;     **efficiency and automation**





**3. Template-driven vs Reactive Forms**



**template-driven forms** 





&#x20;  **form logic is mainly in HTML**

&#x20;  **uses ngModel ,two way binding**

&#x20;  **suitable for simple forms**



**reactive forms**



&#x20;      **preferred for complex or scalable apps**

&#x20;      **from logic written in typescript**

&#x20;      **sync and predictable updates**

&#x20;      **Uses FormControl, FormGroup and FormArray.**







**4. Understanding FormsModule**





&#x20;   **required when you want to create template-driven forms.**



**it provides:**



**nModel**

**ngForm**

**Two-way data binding**





**5. Understanding ReactiveFormsModule**





**it is required when you create reactive forms**



&#x20;**importing ReactiveFormsModule lets you define, validate, and manage your entire form structure programmatically inside your TypeScript component class**



**It provides:**

**template binding directives**

**- FormControl**

**- FormGroup**

**- FormArray**

**- formControlName**

**- formGroup**



**injectable services**

**-form builder**





**6. Introduction to FormControl**



&#x20;       **it tracks tha value,validation status,and interaction state of a single form input**



&#x20;**example:**

**- Name**

**- Email**

**- Password**   





&#x20;**7. Introduction to FormGroup**





&#x20;     **it is a container in reactive forms that aggregates multiple abstractControl instances into a single one with combined value and validation state** 



**it gives you one unified place to read the entire forms data,check every field is valid and run validation**





**formGroup aggregate state**





**combined value**

**rolled up validity**

**group level validators**

**nested grp**







**8. Introduction to FormArray**

&#x20;  





&#x20;    **it manages the dynamic ,indexed list of form controls,form grps or nested form arrays** 



**it stores co trolls in a sequential array so ypu can add,remove ,reorder fields at runtime when the exact num of ip in unknown**







**9. Understanding Form States**



&#x20;      **track whether a control, group, or array is valid, interacted with, modified, or pending**



**Valid	    Input satisfies validation rules**

**Invalid	    Input does not satisfy validation rules**

**Pristine    User has not changed the value**

**Dirty	    User has changed the value**

**Touched	    User has focused and left the field**

**Untouched   User has not blurred the field**

**Pending	    Async validation is in progress**





&#x20;     



###### **B. Template-driven Forms**







**1. Creating forms using Angular templates**





&#x20;      **to create template driven form in Angular**



**1. Import FormsModule: Add FormsModule from @angular/forms to your component's imports array so Angular can recognize form directives.**



**2. Define a data model: Create a plain TypeScript object in your component class to hold initial field values.**



**3. Configure the <form> tag: Attach a template reference variable set to ngForm  and listen for submission using (ngSubmit).**



**4. Bind input controls: Add (ngModel) to sync each input with your data object, and include a unique name attribute so Angular registers the field.**



**5. Add HTML validation: Place standard HTML attributes like required or minlength on inputs and inspect field states (valid, touched, dirty) using local references like #field="ngModel"**





**2. Understanding ngForm**

&#x20;



**automatically creates and manages a form when Angular's FormsModule is imported.**



&#x20;**It tracks:**

**- Form values**

**- Form validation**

**- Form states**

**- Submission status**





**3. Understanding ngModel**



**connects an HTML input field with a TypeScript variable. this is called two way binding**

**which means** 

**- If the user changes the input, the TypeScript variable updates.**

**- If the TypeScript variable changes, the input updates.**





**4. Two-way data binding**



&#x20;    **Two-way data binding in Angular keeps your TypeScript state and HTML template automatically in sync**



**so changing a value in code updates the UI, and typing in an input updates the state right back.** 



**In templates, it uses the "banana-in-a-box" \[(...)] syntax, which combines property binding \[...] (data in) and event binding (...) (events out).**

&#x20;   





&#x20;    

**5. Accessing form values**





**two ways** 



**reactive forms** 



**When you use FormGroup, FormControl, or FormArray, the values live right on the control tree**



**template -driven forms**



**If you're working with a template-driven form, grab the NgForm instance via a template reference variable**





**6. Handling form submission**



&#x20;       **handle form submission by binding the ngSubmit event to a component method on your form elememnt**







**7. Implementing basic validation**



&#x20;**angular supports built in validation attributes**



**reactive forms:** 

**Pass a single validator or an array of validators into FormControl (or FormBuilder)**



**template -driven forms:
Add standard attributes alongside ngModel and use a # template variable to inspect state**









**8. Displaying validation messages**





&#x20;     **if the user enters invalid info it displays error msg**









###### **C. Reactive Forms**









**1. Understanding Reactive Form Architecture**





&#x20;  **it follows a model driven architecture, which means we define the form structure in Typescript and connect it to html**



&#x20;**1. TypeScript creates the form.**

**2. FormGroup manages multiple controls.**

**3. FormControl manages individual input fields.**

**4. HTML connects to the form using formGroup and formControlName.**

**5. Angular synchronizes the values and validation states**  







**2. Creating Forms Using FormBuilder**



&#x20;     **it is provided by angular that makes creating forms easier using FormGroup,FormCOntrol and FormArray instances instead of creating new FormControl everytime**



**6. Accessing Form Values**



&#x20;      **in angular forms,values can be read sync with .value or .getRawValue()**



**synchronous Reads**

**reactive streams**







**7. Setting and Patching Form Values**





**A.setValue():**



**updates all controls in the formGroup,must provide values for all controls in the group**



**replace every control in the form/grp at once** 



**requires keys and nested structures to match the forms exacty,missing or extra key throws error**





**B.patchValue():**



**update only a subset of a fields-ideal when loading partial API data or editing one section**



**updates matching controls \& safely skips omitted fields**





**8. Resetting Forms**



**reset() clears the form and resets its interaction states.**

&#x20;   

**After resetting, controls become pristine and untouched**





&#x20;  **basic \& default reset**

&#x20;  **controlling event and state** 





&#x20;**9. Dynamically Adding and Removing Form Controls**



&#x20; 



&#x20; **Sometimes an application needs to add fields based on user requirements.**



**add a control**



**addSkill() {**

&#x20; **this.skills.push(**

&#x20;   **this.fb.control('')**

&#x20; **);**

**}**







**remove the control:**



**removeSkill(index: number) {**

&#x20; **this.skills.removeAt(index);**

**}**





**10. Handling Form Submission**





&#x20;   **handle submission by binding (ngSubmit) on <form>, validating before reading getRawValue(), locking the submit state during async requests, and resetting once complete.**





&#x20;   





###### &#x20;**D. Form Validation**

###### 

###### 

&#x20;**1. Required Validation**

###### 

&#x20;     **The Validators.required validator ensures that an input field is not empty.**

**and treats null, undefined, '', or an empty array \[] as invalid.**







**2. Minimum and Maximum Length**



&#x20;  

**Minimum and maximum length validation in Angular enforces character or item count bounds using**

&#x20;**Validators.minLength(n)** 

&#x20;**Validators.maxLength(n)**



&#x20;**in Reactive Forms or HTML minlength / maxlength attributes in Template-Driven Forms, inspecting .length on strings or arrays.**

###### &#x20;          



**3. Minimum and Maximum Values**



&#x20;     **it enforce numeric lower and upper bounds using**

&#x20;**Validators.min(n)**

**validators.max(n)**



**converting the control's value with Number(...) and returning min amd max when out of range** 





**4. Email Validation**







&#x20;      **it checks email format using validators.email in reactive forms** 

**or email directive in template driven forms returning email:true when the value isn't a valid email shape** 





&#x20;**5. Pattern validation**



**Validators.pattern() checks whether input matches a particular pattern.**



**For example, validating a 10-digit phone number**





**string pattern get auto anchored**

**empty values pass automatically**





**6. Custom validation**





&#x20;    **enforce domain rules that built in validators dont cover by writing a validatorsFn- a func that returns null when a valid or an error object** 



**Sometimes built-in validators are not enough.**



**eg, suppose you want to prevent users from entering the word admin as their username.**



**We can create our own validator.** 





**7. Cross-field Validation**



**Cross-field validation checks multiple fields together.**



**Suppose an employee registration form has:**

**- Start Date**

**- End Date**

**The End Date should be later than the Start Date.**



**We need to compare two controls inside the same FormGroup.**

&#x20;   

&#x20;      

**8. Password and Confirm-password Matching**





&#x20;**cross-field check—best implemented as a FormGroup-level ValidatorFn that compares password and confirmPassword and returns { passwordMismatch: true } when they don't match**





**group level password match validator** 

**component \& template** 







**9. Synchronous and Asynchronous Validators**







**A. Synchronous Validators**



**These validators execute immediately.**



**Examples:**

**- Required**

**- Email**

**- Minimum length**

**- Pattern**







**B. Asynchronous Validators**



**These validators perform operations that take time, usually involving a server or API.**

**verifying email or username that is already taken on a server** 







&#x20;     

###### **E. Dynamic Form Handling**





**1. Dynamic Form Fields**





**Dynamic form fields in Angular let a form's inputs adapt at runtime—either by repeating controls with FormArray (like tags, phone numbers, or line items)** 



**or by adding/removing keys on a FormGroup / FormRecord based on data or user actions.**

&#x20;  



**2. FormArray Implementation**



&#x20;      **it manages the ordered list of controls or nested groups most commonly repeating FormGroup rows**







**3. Adding and Removing Form Controls**



&#x20;   **add and remove controls dynamically using** 

**push()** 

**insert()** 

**removeAt()**

**clear() on a FormArray,** 



**addControl()** 

**removeControl()**

**setControl() on a FormGroup (or FormRecord).**





**4. Conditional Form Fields**





&#x20;   **it appears based on user selections**

**Conditional form fields in Angular show, hide, and toggle validation on dependent inputs based on another control's value keeping the control defined in the FormGroup and calling enable () and disable()**







**5. Enabling and Disabling Controls**





**Sometimes we need to disable input fields.**



**Example: If an employee has no experience, the previous company field should be disabled.**



&#x20;**disable() :prevents user interaction and excludes the control from the FormGroup's normal .value.**



&#x20;**enable(): makes it active again.**

&#x20;   

**6. Dynamic Validation**



&#x20;    **change a control's validation rules at runtime using** 

**setValidators()**

**addValidators()**

**removeValidators()**

**clearValidators()—always followed by updateValueAndValidity()** 

**so Angular immediately recalculates the control and parent form status.**

&#x20;      

**1. Swapping Validators Based on User Choice**

**2. Choosing the Right Validator Method**



**Sometimes validation rules change based on user selections**



**If the employee has experience, the company name becomes mandatory.**





**7. Handling Optional Fields**



&#x20;    **it is not compulsory to fill the field if the  wants they can fill or else no need** 



###### **users can submit the form without entering those values, provided the other required fields are valid.**

&#x20;     





###### **F. Form Submission and Error Handling** 





**1.handling form submission**



&#x20; **ngSubmit handles the form submission event** 

&#x20;**collect user entered data and process it** 





**2.Preventing invalid submissions**



&#x20;  **valid(), invalid() checks whether the form data satisfies validation rules** 

**stops users from submitting incomplete or incorrect data**



**3.Field-specific errors**





**get(),hasError() identifies which fields has a valiadation error**







###### **4. Managing Form Loading States**

&#x20; 





&#x20;     **ensures that users cannot double submit or edit stale values while data is being fetched or saved .it is handled with angular signals**  



**Separate isLoading (initial fetch) from isSubmitting (save)**

**Always use finalize()**

**Guard onSubmit() against rapid clicks**

**Preserve permanently locked fields**



**5.Handling submission errors.**



**When sending form data to a backend, the request can fail.**

**We use try, catch and finally with asynchronous functions**



**catching HTTP or API failures, showing a form-level message when appropriate, and mapping backend field errors onto individual controls with setErrors() so the user sees exactly what to fix without losing their input.**



**6. Resetting Forms After Successful Submission**



&#x20;       **for resetting we use form.reset() with NonNullableFormBuilder**      



**create forms** 

**edit forms**

**dynamic FormArray rows**

**suppressing side effects during reset**









**7. Understanding setValue() and patchValue()**





**A. setValue(): replaces every control in the form or grp at once** 

**Use setValue() when you want compile-time and runtime guarantees that your payload/state matches the entire form schema**



**B.patchValue():updates only the matching controls you pass** 



**Use patchValue() when hydrating an edit form from a partial API DTO, updating one section, or applying defaults without rebuilding the whole object.**













