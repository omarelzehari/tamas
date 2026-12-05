(() => {
  const storageKey = 'tamas-admin-data-v1';
  const courtSeed = [
    ['01', 'El Kaptain', 'الكابتن'],
    ['02', 'Nile', 'النيل'],
    ['03', 'Pharaohs', 'الفراعنة'],
    ['04', 'Pyramids', 'بيراميدز'],
    ['05', 'REDs', 'ريدز'],
    ['06', 'Champions', 'الأبطال'],
    ['07', 'Zamalek', 'الزمالك'],
    ['08', 'Third North', 'التالتة شمال'],
    ['09', 'Barca', 'برسا'],
    ['10', 'Madrid', 'مدريد']
  ];

  const copy = {
    en: {
      paid: 'Paid',
      pending: 'Pending',
      confirmed: 'Confirmed',
      cancelled: 'Cancelled',
      active: 'Active',
      maintenance: 'Maintenance',
      available: 'Available',
      inUse: 'In use',
      unavailable: 'Unavailable',
      view: 'Details',
      edit: 'Edit',
      cancel: 'Cancel',
      delete: 'Delete',
      durationUnit: 'h',
      readError: 'Saved demo data could not be read. Clear the site data to restart this demo.',
      writeError: 'Changes could not be saved in this browser.',
      invalidPhone: 'Enter a valid Egyptian mobile number, such as 01012345678.',
      outsideHours: 'Start between 3 PM and 3 AM, and finish no later than 3 AM.',
      unavailableCourt: 'This court is in maintenance and cannot be booked.',
      conflict: 'This court already has a confirmed booking at that time.',
      noSuchBooking: 'The requested booking could not be found.',
      cancelConfirm: 'Cancel this booking? It will no longer block the court.',
      deleteConfirm: 'Permanently delete this booking?',
      bookingSaved: 'Booking saved.',
      courtSaved: 'Court changes saved.',
      invalidRate: 'Enter a valid hourly rate of zero or more.',
      requiredFields: 'Complete all required booking fields.',
      bookingAvailable: 'No conflict detected. This court is available for the selected time.',
      startTime: 'Start time',
      customer: 'Customer',
      court: 'Court',
      date: 'Operating date',
      day: 'Day',
      phone: 'Phone',
      duration: 'Duration',
      endTime: 'End time',
      hourlyPrice: 'Hourly price',
      total: 'Total',
      payment: 'Payment',
      bookingStatus: 'Booking status',
      notes: 'Notes',
      editBooking: 'Edit booking',
      phoneSearchHint: 'Egyptian mobile number, e.g. 01012345678'
    },
    ar: {
      paid: 'مدفوع',
      pending: 'معلّق',
      confirmed: 'مؤكد',
      cancelled: 'ملغي',
      active: 'يعمل',
      maintenance: 'صيانة',
      available: 'متاح',
      inUse: 'محجوز الآن',
      unavailable: 'غير متاح',
      view: 'التفاصيل',
      edit: 'تعديل',
      cancel: 'إلغاء',
      delete: 'حذف',
      durationUnit: 'س',
      readError: 'تعذرت قراءة بيانات العرض المحفوظة. امسح بيانات الموقع لإعادة تشغيل النموذج.',
      writeError: 'تعذر حفظ التغييرات في هذا المتصفح.',
      invalidPhone: 'أدخل رقم هاتف مصري صحيحًا، مثل 01012345678.',
      outsideHours: 'يبدأ الحجز من ٣ عصرًا وحتى قبل ٣ فجرًا، وينتهي بحد أقصى ٣ فجرًا.',
      unavailableCourt: 'الملعب في الصيانة ولا يمكن حجزه.',
      conflict: 'يوجد حجز مؤكد لهذا الملعب في نفس الوقت.',
      noSuchBooking: 'تعذر العثور على الحجز المطلوب.',
      cancelConfirm: 'هل تريد إلغاء الحجز؟ لن يمنع بعد ذلك حجز الملعب.',
      deleteConfirm: 'هل تريد حذف هذا الحجز نهائيًا؟',
      bookingSaved: 'تم حفظ الحجز.',
      courtSaved: 'تم حفظ تغييرات الملعب.',
      invalidRate: 'أدخل سعر ساعة صحيحًا لا يقل عن صفر.',
      requiredFields: 'أكمل كل بيانات الحجز المطلوبة.',
      bookingAvailable: 'لا يوجد تعارض. الملعب متاح في الموعد المحدد.',
      startTime: 'وقت البداية',
      customer: 'العميل',
      court: 'الملعب',
      date: 'تاريخ التشغيل',
      day: 'اليوم',
      phone: 'الهاتف',
      duration: 'المدة',
      endTime: 'وقت النهاية',
      hourlyPrice: 'سعر الساعة',
      total: 'الإجمالي',
      payment: 'الدفع',
      bookingStatus: 'حالة الحجز',
      notes: 'ملاحظات',
      editBooking: 'تعديل الحجز',
      phoneSearchHint: 'رقم هاتف مصري، مثل 01012345678'
    }
  };

  const language = () => document.documentElement.lang === 'ar' ? 'ar' : 'en';
  const t = (key) => copy[language()][key] || key;
  const locale = () => language() === 'ar' ? 'ar-EG' : 'en-GB';
  const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);

  const defaultData = () => ({
    version: 1,
    nextBookingNumber: 1,
    courts: courtSeed.map(([id, nameEn, nameAr]) => ({
      id,
      nameEn,
      nameAr,
      hourlyPrice: 200,
      status: 'active'
    })),
    bookings: []
  });

  const notice = (message) => {
    const element = document.querySelector('[data-admin-notice]');
    if (!element) {
      window.alert(message);
      return;
    }
    element.textContent = message;
    element.hidden = false;
  };

  const saveData = (data) => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error('Unable to save Tamas demo data.', error);
      notice(t('writeError'));
      return false;
    }
  };

  const loadData = () => {
    const stored = localStorage.getItem(storageKey);
    if (stored === null) {
      const initialData = defaultData();
      if (!saveData(initialData)) throw new Error(t('writeError'));
      return initialData;
    }

    let data;
    try {
      data = JSON.parse(stored);
    } catch (error) {
      console.error('Unable to parse Tamas demo data.', error);
      throw new Error(t('readError'));
    }

    if (!data || data.version !== 1 || !Array.isArray(data.courts) || !Array.isArray(data.bookings)) {
      throw new Error(t('readError'));
    }
    const validCourts = data.courts.length === 10
      && new Set(data.courts.map((court) => court.id)).size === 10
      && data.courts.every((court) => (
        typeof court.id === 'string'
        && typeof court.nameEn === 'string'
        && typeof court.nameAr === 'string'
        && Number.isFinite(court.hourlyPrice)
        && court.hourlyPrice >= 0
        && (court.status === 'active' || court.status === 'maintenance')
      ));
    const validBookings = data.bookings.every((booking) => (
      booking
      && typeof booking.id === 'string'
      && typeof booking.courtId === 'string'
      && typeof booking.customerName === 'string'
      && typeof booking.phone === 'string'
      && typeof booking.operatingDate === 'string'
      && typeof booking.startTime === 'string'
      && Number.isFinite(booking.duration)
      && Number.isFinite(booking.hourlyPrice)
      && Number.isFinite(booking.totalPrice)
      && Number.isFinite(new Date(booking.startAt).getTime())
      && Number.isFinite(new Date(booking.endAt).getTime())
      && (booking.paymentStatus === 'paid' || booking.paymentStatus === 'pending')
      && (booking.status === 'confirmed' || booking.status === 'cancelled')
    ));
    if (!validCourts || !validBookings) throw new Error(t('readError'));

    const highestBookingNumber = data.bookings.reduce((highest, booking) => {
      const match = typeof booking.id === 'string' ? /^TAM-(\d+)$/.exec(booking.id) : null;
      return match ? Math.max(highest, Number(match[1])) : highest;
    }, 0);
    if (!Number.isSafeInteger(data.nextBookingNumber) || data.nextBookingNumber <= highestBookingNumber) {
      data.nextBookingNumber = highestBookingNumber + 1;
      if (!saveData(data)) throw new Error(t('writeError'));
    }
    return data;
  };

  const courtById = (data, id) => data.courts.find((court) => court.id === id);
  const courtName = (court) => court ? (language() === 'ar' ? court.nameAr : court.nameEn) : '';
  const localizedDigits = (value, minimumDigits) => new Intl.NumberFormat(locale(), {
    minimumIntegerDigits: minimumDigits || 1,
    useGrouping: false
  }).format(Number(value));
  const fullCourtName = (court) => court
    ? `${language() === 'ar' ? 'ملعب' : 'Court'} ${localizedDigits(court.id, 2)} - ${courtName(court)}`
    : '';
  const money = (value) => new Intl.NumberFormat(locale(), {
    style: 'currency',
    currency: 'EGP',
    maximumFractionDigits: 2
  }).format(Number(value) || 0);
  const dateFromISO = (value) => new Date(`${value}T12:00:00`);
  const formatDate = (value) => new Intl.DateTimeFormat(locale(), {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }).format(dateFromISO(value));
  const formatDay = (value) => new Intl.DateTimeFormat(locale(), {
    weekday: 'long'
  }).format(dateFromISO(value));
  const formatTime = (value) => new Intl.DateTimeFormat(locale(), {
    hour: 'numeric',
    minute: '2-digit'
  }).format(new Date(value));
  const localISODate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };
  const operationalDateToday = () => {
    const now = new Date();
    if (now.getHours() < 3) now.setDate(now.getDate() - 1);
    return localISODate(now);
  };
  const getBookingStart = (operatingDate, startTime) => {
    const [hour, minute] = startTime.split(':').map(Number);
    const date = dateFromISO(operatingDate);
    date.setHours(hour, minute, 0, 0);
    if (hour < 3) date.setDate(date.getDate() + 1);
    return date;
  };
  const getOperatingEnd = (operatingDate) => {
    const date = dateFromISO(operatingDate);
    date.setDate(date.getDate() + 1);
    date.setHours(3, 0, 0, 0);
    return date;
  };
  const getAvailability = (data, court) => {
    if (court.status !== 'active') return 'unavailable';
    const now = Date.now();
    const isInUse = data.bookings.some((booking) => (
      booking.courtId === court.id
      && booking.status === 'confirmed'
      && new Date(booking.startAt).getTime() <= now
      && new Date(booking.endAt).getTime() > now
    ));
    return isInUse ? 'inUse' : 'available';
  };
  const statusText = (status) => {
    const keys = {
      paid: 'paid',
      pending: 'pending',
      confirmed: 'confirmed',
      cancelled: 'cancelled',
      active: 'active',
      maintenance: 'maintenance'
    };
    const key = keys[status];
    if (!key) return status;
    if (copy[language()][key]) return copy[language()][key];
    const translation = document.querySelector(`[data-i18n="${key}"]`);
    return translation ? translation.textContent : status;
  };

  const setupMobileMenu = () => {
    const button = document.querySelector('.admin-menu-toggle');
    const scrim = document.querySelector('[data-admin-scrim]');
    if (!button || !scrim) return;

    const closeMenu = () => {
      document.body.classList.remove('admin-menu-open');
      button.setAttribute('aria-expanded', 'false');
    };
    button.setAttribute('aria-label', document.documentElement.lang === 'ar' ? 'افتح قائمة الإدارة' : 'Open admin menu');
    button.addEventListener('click', () => {
      const isOpen = document.body.classList.toggle('admin-menu-open');
      button.setAttribute('aria-expanded', String(isOpen));
    });
    scrim.addEventListener('click', closeMenu);
    document.querySelectorAll('.admin-navigation a').forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
  };

  const renderDashboard = (data) => {
    const today = operationalDateToday();
    const confirmedBookings = data.bookings.filter((booking) => booking.status === 'confirmed');
    const todayBookings = confirmedBookings.filter((booking) => booking.operatingDate === today).length;
    const availableCount = data.courts.filter((court) => getAvailability(data, court) === 'available').length;
    const collected = confirmedBookings
      .filter((booking) => booking.paymentStatus === 'paid')
      .reduce((sum, booking) => sum + Number(booking.totalPrice), 0);
    const expected = confirmedBookings.reduce((sum, booking) => sum + Number(booking.totalPrice), 0);
    const pending = confirmedBookings
      .filter((booking) => booking.paymentStatus === 'pending')
      .reduce((sum, booking) => sum + Number(booking.totalPrice), 0);

    document.querySelector('[data-stat="todayBookings"]').textContent = localizedDigits(todayBookings);
    document.querySelector('[data-stat="availableCourts"]').textContent = localizedDigits(availableCount);
    document.querySelector('[data-stat="collectedRevenue"]').textContent = money(collected);
    document.querySelector('[data-stat="expectedRevenue"]').textContent = money(expected);
    document.querySelector('[data-stat="pendingPayments"]').textContent = money(pending);

    const upcoming = confirmedBookings
      .filter((booking) => new Date(booking.startAt).getTime() > Date.now())
      .sort((left, right) => new Date(left.startAt) - new Date(right.startAt))
      .slice(0, 6);
    const upcomingElement = document.querySelector('[data-dashboard-upcoming]');
    upcomingElement.innerHTML = upcoming.length
      ? upcoming.map((booking) => {
        const court = courtById(data, booking.courtId);
        return `<div class="upcoming-row">
          <time datetime="${escapeHtml(booking.startAt)}">${escapeHtml(formatDate(booking.operatingDate))}<small>${escapeHtml(formatTime(booking.startAt))}</small></time>
          <span><strong>${escapeHtml(booking.customerName)}</strong><small>${escapeHtml(fullCourtName(court))}</small></span>
          <span class="status-pill${booking.paymentStatus === 'pending' ? ' status-pill--pending' : ''}">${escapeHtml(statusText(booking.paymentStatus))}</span>
        </div>`;
      }).join('')
      : `<p class="admin-empty-state">${escapeHtml(document.documentElement.lang === 'ar' ? 'لا توجد حجوزات قادمة. أضف حجزًا للبدء.' : 'No upcoming bookings. Add a booking to get started.')}</p>`;

    document.querySelector('[data-court-snapshot]').innerHTML = data.courts.map((court) => {
      const status = getAvailability(data, court);
      const dotClass = status === 'available' ? '' : status === 'inUse' ? ' availability-dot--busy' : ' availability-dot--off';
      return `<div class="court-snapshot-item"><span>${escapeHtml(fullCourtName(court))}</span><span class="court-snapshot-status"><i class="availability-dot${dotClass}"></i>${escapeHtml(t(status))}</span></div>`;
    }).join('');
  };

  const populateCourtFilter = (data, selectedValue) => {
    const select = document.querySelector('[data-filter-court]');
    if (!select) return;
    select.innerHTML = `<option value="">${escapeHtml(document.documentElement.lang === 'ar' ? 'كل الملاعب' : 'All courts')}</option>`
      + data.courts.map((court) => `<option value="${escapeHtml(court.id)}">${escapeHtml(fullCourtName(court))}</option>`).join('');
    select.value = selectedValue || '';
  };

  const renderBookingList = (data) => {
    const list = document.querySelector('[data-booking-list]');
    if (!list) return;
    const query = document.querySelector('[data-booking-search]').value.trim().toLocaleLowerCase();
    const date = document.querySelector('[data-filter-date]').value;
    const courtId = document.querySelector('[data-filter-court]').value;
    const paymentStatus = document.querySelector('[data-filter-payment]').value;
    const status = document.querySelector('[data-filter-status]').value;
    const bookings = data.bookings.filter((booking) => {
      const court = courtById(data, booking.courtId);
      const searchText = [
        booking.id,
        booking.customerName,
        booking.phone,
        court && court.nameEn,
        court && court.nameAr,
        fullCourtName(court)
      ].join(' ').toLocaleLowerCase();
      return (!query || searchText.includes(query))
        && (!date || booking.operatingDate === date)
        && (!courtId || booking.courtId === courtId)
        && (!paymentStatus || booking.paymentStatus === paymentStatus)
        && (!status || booking.status === status);
    }).sort((left, right) => new Date(right.startAt) - new Date(left.startAt));

    document.querySelector('[data-booking-count]').textContent = localizedDigits(bookings.length);
    list.innerHTML = bookings.length ? bookings.map((booking) => {
      const court = courtById(data, booking.courtId);
      const statusClass = booking.status === 'cancelled' ? ' status-pill--cancelled' : '';
      const paymentClass = booking.paymentStatus === 'pending' ? ' status-pill--pending' : '';
      const detailItems = [
        ['phone', booking.phone],
        ['date', formatDate(booking.operatingDate)],
        ['day', formatDay(booking.operatingDate)],
        ['startTime', formatTime(booking.startAt)],
        ['duration', `${localizedDigits(booking.duration)} ${t('durationUnit')}`],
        ['endTime', formatTime(booking.endAt)],
        ['hourlyPrice', money(booking.hourlyPrice)],
        ['total', money(booking.totalPrice)],
        ['notes', booking.notes || '—']
      ];
      return `<article class="booking-card" data-booking-card="${escapeHtml(booking.id)}">
        <div class="booking-card-main">
          <div><strong>${escapeHtml(booking.customerName)}</strong><small>${escapeHtml(booking.id)}</small></div>
          <div><strong>${escapeHtml(fullCourtName(court))}</strong><small>${escapeHtml(formatDate(booking.operatingDate))} · ${escapeHtml(formatTime(booking.startAt))}</small></div>
          <div><span class="status-pill${statusClass}">${escapeHtml(statusText(booking.status))}</span><small><span class="status-pill${paymentClass}">${escapeHtml(statusText(booking.paymentStatus))}</span></small></div>
          <div class="booking-card-actions">
            <a class="admin-action-button" href="booking-form.html?id=${encodeURIComponent(booking.id)}">${escapeHtml(t('edit'))}</a>
            ${booking.status === 'confirmed' ? `<button class="admin-action-button" type="button" data-booking-action="cancel" data-booking-id="${escapeHtml(booking.id)}">${escapeHtml(t('cancel'))}</button>` : ''}
            <button class="admin-action-button admin-action-button--danger" type="button" data-booking-action="delete" data-booking-id="${escapeHtml(booking.id)}">${escapeHtml(t('delete'))}</button>
          </div>
        </div>
        <details class="booking-details">
          <summary>${escapeHtml(document.documentElement.lang === 'ar' ? 'عرض التفاصيل' : 'View details')}</summary>
          <dl class="booking-details-grid">${detailItems.map(([key, value]) => `<div><dt>${escapeHtml(t(key))}</dt><dd>${escapeHtml(value)}</dd></div>`).join('')}</dl>
        </details>
      </article>`;
    }).join('') : `<p class="admin-empty-state">${escapeHtml(document.documentElement.lang === 'ar' ? 'لا توجد حجوزات مطابقة للفلاتر.' : 'No reservations match these filters.')}</p>`;
  };

  const setupBookings = (data) => {
    const search = document.querySelector('[data-booking-search]');
    if (!search) return;
    populateCourtFilter(data);
    const rerender = () => renderBookingList(data);
    [search, ...document.querySelectorAll('[data-filter-date], [data-filter-court], [data-filter-payment], [data-filter-status]')]
      .forEach((control) => control.addEventListener(control === search ? 'input' : 'change', rerender));
    document.querySelector('[data-booking-list]').addEventListener('click', (event) => {
      const button = event.target.closest('[data-booking-action]');
      if (!button) return;
      const booking = data.bookings.find((item) => item.id === button.dataset.bookingId);
      if (!booking) {
        notice(t('noSuchBooking'));
        return;
      }
      let nextBookings;
      if (button.dataset.bookingAction === 'cancel') {
        if (!window.confirm(t('cancelConfirm'))) return;
        nextBookings = data.bookings.map((item) => item.id === booking.id
          ? { ...item, status: 'cancelled' }
          : item);
      } else if (button.dataset.bookingAction === 'delete') {
        if (!window.confirm(t('deleteConfirm'))) return;
        nextBookings = data.bookings.filter((item) => item.id !== booking.id);
      }
      if (nextBookings && saveData({ ...data, bookings: nextBookings })) {
        data.bookings = nextBookings;
        rerender();
      }
    });
    rerender();
  };

  const updateBookingCourtOptions = (data, selectedValue, editingBooking) => {
    const select = document.querySelector('[data-booking-court]');
    if (!select) return;
    const choices = data.courts.filter((court) => court.status === 'active' || (editingBooking && court.id === editingBooking.courtId));
    select.innerHTML = `<option value="">${escapeHtml(document.documentElement.lang === 'ar' ? 'اختر ملعبًا' : 'Select a court')}</option>`
      + choices.map((court) => `<option value="${escapeHtml(court.id)}">${escapeHtml(fullCourtName(court))}</option>`).join('');
    select.value = selectedValue || '';
  };

  const setupBookingForm = (data) => {
    const form = document.querySelector('[data-booking-form]');
    if (!form) return;
    const params = new URLSearchParams(window.location.search);
    const bookingId = params.get('id');
    const existing = bookingId ? data.bookings.find((booking) => booking.id === bookingId) : null;
    if (bookingId && !existing) {
      notice(t('noSuchBooking'));
      form.hidden = true;
      return;
    }
    const title = document.querySelector('[data-booking-form-title]');
    if (existing) {
      title.textContent = document.documentElement.lang === 'ar' ? 'تعديل الحجز' : 'Edit booking';
    }
    updateBookingCourtOptions(data, existing && existing.courtId, existing);
    const controls = form.elements;
    if (existing) {
      controls.customerName.value = existing.customerName;
      controls.phone.value = existing.phone;
      controls.operatingDate.value = existing.operatingDate;
      controls.startTime.value = existing.startTime;
      controls.duration.value = existing.duration;
      controls.paymentStatus.value = existing.paymentStatus;
      controls.status.value = existing.status;
      controls.notes.value = existing.notes || '';
    } else {
      controls.operatingDate.value = operationalDateToday();
      controls.startTime.value = '15:00';
    }
    let selectedCourtId = existing ? existing.courtId : '';
    let selectedHourlyPrice = existing ? Number(existing.hourlyPrice) : null;

    const updateCalculatedFields = () => {
      const court = courtById(data, controls.courtId.value);
      const hourlyPrice = court
        ? (selectedHourlyPrice === null ? Number(court.hourlyPrice) : selectedHourlyPrice)
        : null;
      const operatingDate = controls.operatingDate.value;
      const startTime = controls.startTime.value;
      const duration = Number(controls.duration.value);
      const dayOutput = form.querySelector('[data-booking-day]');
      const endOutput = form.querySelector('[data-booking-end]');
      const rateOutput = form.querySelector('[data-booking-rate]');
      const totalOutput = form.querySelector('[data-booking-total]');
      const validationOutput = form.querySelector('[data-booking-validation]');
      dayOutput.textContent = operatingDate ? formatDay(operatingDate) : '—';
      rateOutput.textContent = court ? money(hourlyPrice) : '—';
      totalOutput.textContent = court && duration > 0 ? money(hourlyPrice * duration) : '—';
      if (!operatingDate || !startTime || !(duration > 0)) {
        endOutput.textContent = '—';
        validationOutput.textContent = '';
        validationOutput.className = 'booking-availability admin-field--wide';
        return;
      }
      const start = getBookingStart(operatingDate, startTime);
      const end = new Date(start.getTime() + duration * 60 * 60 * 1000);
      endOutput.textContent = formatTime(end);
      let validationMessage = '';
      let isError = false;
      const [hour, minute] = startTime.split(':').map(Number);
      const startMinutes = hour * 60 + minute;
      if ((startMinutes >= 180 && startMinutes < 900) || end > getOperatingEnd(operatingDate)) {
        validationMessage = t('outsideHours');
        isError = true;
      } else if (court && court.status !== 'active' && controls.status.value === 'confirmed') {
        validationMessage = t('unavailableCourt');
        isError = true;
      } else {
        const overlaps = data.bookings.some((booking) => (
          booking.id !== (existing && existing.id)
          && booking.courtId === controls.courtId.value
          && booking.status === 'confirmed'
          && controls.status.value === 'confirmed'
          && new Date(booking.startAt) < end
          && start < new Date(booking.endAt)
        ));
        if (overlaps) {
          validationMessage = t('conflict');
          isError = true;
        } else if (court && controls.status.value === 'confirmed') {
          validationMessage = t('bookingAvailable');
        }
      }
      validationOutput.textContent = validationMessage;
      validationOutput.className = `booking-availability admin-field--wide${validationMessage ? isError ? ' is-error' : ' is-success' : ''}`;
    };

    controls.courtId.addEventListener('change', () => {
      if (controls.courtId.value !== selectedCourtId) {
        const selectedCourt = courtById(data, controls.courtId.value);
        selectedHourlyPrice = selectedCourt ? Number(selectedCourt.hourlyPrice) : null;
        selectedCourtId = controls.courtId.value;
      }
      updateCalculatedFields();
    });
    form.addEventListener('input', updateCalculatedFields);
    form.addEventListener('change', updateCalculatedFields);
    updateCalculatedFields();
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const values = {
        customerName: controls.customerName.value.trim(),
        phone: controls.phone.value.trim(),
        courtId: controls.courtId.value,
        operatingDate: controls.operatingDate.value,
        startTime: controls.startTime.value,
        duration: Number(controls.duration.value),
        paymentStatus: controls.paymentStatus.value,
        status: controls.status.value,
        notes: controls.notes.value.trim()
      };
      if (!values.customerName || !values.courtId || !values.operatingDate || !values.startTime
        || !Number.isFinite(values.duration) || values.duration < 0.5) {
        notice(t('requiredFields'));
        return;
      }
      const normalizedPhone = values.phone.replace(/[\s()-]/g, '');
      if (!/^(?:01[0125]\d{8}|\+201[0125]\d{8})$/.test(normalizedPhone)) {
        notice(t('invalidPhone'));
        controls.phone.focus();
        return;
      }
      const [hour, minute] = values.startTime.split(':').map(Number);
      const startMinutes = hour * 60 + minute;
      if (startMinutes >= 180 && startMinutes < 900) {
        notice(t('outsideHours'));
        controls.startTime.focus();
        return;
      }
      const court = courtById(data, values.courtId);
      if (!court || (court.status !== 'active' && values.status === 'confirmed')) {
        notice(t('unavailableCourt'));
        controls.courtId.focus();
        return;
      }
      const start = getBookingStart(values.operatingDate, values.startTime);
      const end = new Date(start.getTime() + values.duration * 60 * 60 * 1000);
      const hourlyPrice = selectedHourlyPrice === null
        ? Number(court.hourlyPrice)
        : selectedHourlyPrice;
      if (end > getOperatingEnd(values.operatingDate)) {
        notice(t('outsideHours'));
        controls.duration.focus();
        return;
      }
      const overlaps = data.bookings.some((booking) => (
        booking.id !== (existing && existing.id)
        && booking.courtId === values.courtId
        && booking.status === 'confirmed'
        && values.status === 'confirmed'
        && new Date(booking.startAt) < end
        && start < new Date(booking.endAt)
      ));
      if (overlaps) {
        notice(t('conflict'));
        controls.startTime.focus();
        return;
      }

      const booking = {
        id: existing ? existing.id : `TAM-${String(data.nextBookingNumber).padStart(4, '0')}`,
        courtId: values.courtId,
        customerName: values.customerName,
        phone: values.phone,
        operatingDate: values.operatingDate,
        dayOfWeek: new Intl.DateTimeFormat('en-GB', { weekday: 'long' }).format(dateFromISO(values.operatingDate)),
        startTime: values.startTime,
        duration: values.duration,
        startAt: start.toISOString(),
        endAt: end.toISOString(),
        hourlyPrice,
        totalPrice: hourlyPrice * values.duration,
        paymentStatus: values.paymentStatus,
        status: values.status,
        notes: values.notes
      };
      const nextBookings = existing
        ? data.bookings.map((item) => item.id === existing.id ? booking : item)
        : [...data.bookings, booking];
      const nextData = {
        ...data,
        bookings: nextBookings,
        nextBookingNumber: existing ? data.nextBookingNumber : data.nextBookingNumber + 1
      };
      if (saveData(nextData)) {
        data.bookings = nextBookings;
        data.nextBookingNumber = nextData.nextBookingNumber;
        notice(t('bookingSaved'));
        window.location.assign('bookings.html');
      }
    });
  };

  const renderCourts = (data, valuesByCourt) => {
    const container = document.querySelector('[data-courts-list]');
    if (!container) return;
    const unsavedValues = valuesByCourt || {};
    container.innerHTML = data.courts.map((court) => {
      const availability = getAvailability(data, court);
      const dotClass = availability === 'available' ? '' : availability === 'inUse' ? ' availability-dot--busy' : ' availability-dot--off';
      const values = unsavedValues[court.id];
      const rate = values ? values.hourlyPrice : court.hourlyPrice;
      const status = values ? values.status : court.status;
      return `<form class="court-management-card" data-court-form="${escapeHtml(court.id)}">
        <div>
          <h2>${escapeHtml(fullCourtName(court))}</h2>
          <p>${escapeHtml(document.documentElement.lang === 'ar' ? 'الملعب ' + localizedDigits(court.id, 2) : 'Court ' + court.id)}</p>
          <div class="court-card-availability"><span class="availability-dot${dotClass}"></span>${escapeHtml(t(availability))}</div>
        </div>
        <div class="court-management-controls">
          <label class="court-control"><span>${escapeHtml(document.documentElement.lang === 'ar' ? 'سعر الساعة (ج.م.)' : 'Hourly rate (EGP)')}</span><input class="court-rate-input" name="hourlyPrice" type="number" min="0" step="1" value="${escapeHtml(rate)}" required /></label>
          <label class="court-control"><span>${escapeHtml(document.documentElement.lang === 'ar' ? 'حالة الملعب' : 'Court status')}</span><select class="court-status-select" name="status"><option value="active"${status === 'active' ? ' selected' : ''}>${escapeHtml(statusText('active'))}</option><option value="maintenance"${status === 'maintenance' ? ' selected' : ''}>${escapeHtml(statusText('maintenance'))}</option></select></label>
        </div>
        <button class="admin-action-button court-save-button" type="submit">${escapeHtml(document.documentElement.lang === 'ar' ? 'حفظ التعديلات' : 'Save changes')}</button>
      </form>`;
    }).join('');

    container.querySelectorAll('[data-court-form]').forEach((form) => {
      form.addEventListener('input', () => {
        const currentValues = {};
        container.querySelectorAll('[data-court-form]').forEach((item) => {
          currentValues[item.dataset.courtForm] = {
            hourlyPrice: item.elements.hourlyPrice.value,
            status: item.elements.status.value
          };
        });
        container.dataset.unsavedValues = JSON.stringify(currentValues);
      });
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        const court = courtById(data, form.dataset.courtForm);
        const hourlyPrice = Number(form.elements.hourlyPrice.value);
        if (!Number.isFinite(hourlyPrice) || hourlyPrice < 0) {
          notice(t('invalidRate'));
          form.elements.hourlyPrice.focus();
          return;
        }
        const nextCourts = data.courts.map((item) => item.id === court.id
          ? { ...item, hourlyPrice, status: form.elements.status.value }
          : item);
        if (saveData({ ...data, courts: nextCourts })) {
          data.courts = nextCourts;
          notice(t('courtSaved'));
          renderCourts(data);
        }
      });
    });
  };

  const setupCourts = (data) => {
    const container = document.querySelector('[data-courts-list]');
    if (!container) return;
    renderCourts(data);
    container.addEventListener('change', () => {
      const values = {};
      container.querySelectorAll('[data-court-form]').forEach((form) => {
        values[form.dataset.courtForm] = {
          hourlyPrice: form.elements.hourlyPrice.value,
          status: form.elements.status.value
        };
      });
      container.dataset.unsavedValues = JSON.stringify(values);
    });
  };

  const setupSettings = () => {
    const rate = document.querySelector('[data-default-rate]');
    if (rate) rate.textContent = money(200);
  };

  const initialize = () => {
    setupMobileMenu();
    let data;
    try {
      data = loadData();
    } catch (error) {
      console.error('Tamas admin workspace could not start.', error);
      notice(error.message || t('readError'));
      return;
    }

    const page = document.body.dataset.page;
    if (page === 'dashboard') renderDashboard(data);
    if (page === 'bookings') setupBookings(data);
    if (page === 'booking-form') setupBookingForm(data);
    if (page === 'courts') setupCourts(data);
    if (page === 'settings') setupSettings();

    document.querySelectorAll('[data-language]').forEach((button) => {
      button.addEventListener('click', () => {
        window.setTimeout(() => {
          const menuButton = document.querySelector('.admin-menu-toggle');
          if (menuButton) {
            menuButton.setAttribute('aria-label', document.documentElement.lang === 'ar' ? 'افتح قائمة الإدارة' : 'Open admin menu');
          }
          const currentPage = document.body.dataset.page;
          if (currentPage === 'dashboard') renderDashboard(data);
          if (currentPage === 'bookings') {
            populateCourtFilter(data, document.querySelector('[data-filter-court]').value);
            renderBookingList(data);
          }
          if (currentPage === 'booking-form') {
            const selectedCourt = document.querySelector('[data-booking-court]').value;
            const params = new URLSearchParams(window.location.search);
            const existing = data.bookings.find((booking) => booking.id === params.get('id'));
            updateBookingCourtOptions(data, selectedCourt, existing);
            if (existing) {
              document.querySelector('[data-booking-form-title]').textContent = document.documentElement.lang === 'ar' ? 'تعديل الحجز' : 'Edit booking';
            }
          }
          if (currentPage === 'courts') {
            let unsaved = {};
            try {
              unsaved = JSON.parse(document.querySelector('[data-courts-list]').dataset.unsavedValues || '{}');
            } catch (error) {
              console.error('Unable to preserve unsaved court values.', error);
            }
            renderCourts(data, unsaved);
          }
          if (currentPage === 'settings') setupSettings();
        }, 0);
      });
    });
  };

  initialize();
})();
